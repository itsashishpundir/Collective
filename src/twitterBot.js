import { promises as fs } from "node:fs";
import { chromium } from "playwright";
import {
  configPath,
  nowIso,
  promptEnter,
  randomInt,
  readJson,
  runtimePath,
  sessionPath,
  sleep,
  tweetsExamplePath,
  tweetsPath,
  writeJson
} from "./utils.js";

const HOME_URL = "https://x.com/home";

function queueType(item) {
  return item.type ?? item.kind;
}

export class TwitterAutomation {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
    this.config = null;
    this.runtime = null;
    this.tweets = [];
  }

  async init() {
    this.config = await readJson(configPath, {});
    this.runtime = await readJson(runtimePath, {
      nextReplyNotBefore: null,
      lastAnalyticsSweepAt: null
    });
    this.tweets = await readJson(tweetsPath, await readJson(tweetsExamplePath, []));
    this.browser = await chromium.launch({
      headless: this.config.headless !== false
    });
    this.context = await this.createContextFromSession();
    this.page = await this.context.newPage();
    await this.ensureAuthenticated();
  }

  async close() {
    if (this.context) {
      await this.context.storageState({ path: sessionPath }).catch(() => {});
      await this.context.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }

  async runLoop() {
    while (true) {
      await this.ensureAuthenticated();
      await this.postQueuedTweet();
      await this.scrapePostedAnalytics();
      await this.processReplyQueue();
      await this.persistState();
      await sleep(this.config.loopPauseMs ?? 45000);
    }
  }

  async persistState() {
    await writeJson(runtimePath, this.runtime);
    await writeJson(tweetsPath, this.tweets);
    await this.context.storageState({ path: sessionPath });
  }

  async createContextFromSession() {
    try {
      await fs.access(sessionPath);
      return this.browser.newContext({ storageState: sessionPath });
    } catch {
      return this.browser.newContext();
    }
  }

  async ensureAuthenticated() {
    await this.page.goto(HOME_URL, { waitUntil: "domcontentloaded" });
    if (await this.isLoginPage()) {
      await this.refreshSessionInteractively();
      await this.page.goto(HOME_URL, { waitUntil: "domcontentloaded" });
    }
  }

  async isLoginPage() {
    const url = this.page.url();
    if (url.includes("/login") || url.includes("/i/flow/login")) {
      return true;
    }
    return this.page.getByText("Sign in").first().isVisible().catch(() => false);
  }

  async refreshSessionInteractively() {
    if (this.config.headless !== false) {
      await this.close();
      this.browser = await chromium.launch({ headless: false });
      this.context = await this.createContextFromSession();
      this.page = await this.context.newPage();
    }
    await this.page.goto("https://x.com/login", { waitUntil: "domcontentloaded" });
    await promptEnter("Manual login required in the visible browser. Press Enter after the home feed loads.");
    await this.context.storageState({ path: sessionPath });
  }

  async postQueuedTweet() {
    const nextTweet = this.tweets.find((item) => queueType(item) === "post" && item.status === "queued");
    if (!nextTweet) {
      return;
    }

    await this.page.goto(HOME_URL, { waitUntil: "domcontentloaded" });
    const composer = this.page.locator('[data-testid="tweetTextarea_0"]').first();
    await composer.waitFor({ state: "visible", timeout: 30000 });
    await composer.click();
    await this.page.keyboard.type(nextTweet.text, {
      delay: randomInt(this.config.typingDelayMsMin ?? 50, this.config.typingDelayMsMax ?? 150)
    });
    await this.page.getByTestId("tweetButtonInline").click();
    nextTweet.url = await this.captureLatestProfileTweetUrl().catch(() => nextTweet.url ?? null);

    nextTweet.status = "posted";
    nextTweet.postedAt = nowIso();
  }

  async scrapePostedAnalytics() {
    const pollMinutes = this.config.analyticsPollMinutes ?? 30;
    const lastSweep = this.runtime.lastAnalyticsSweepAt ? new Date(this.runtime.lastAnalyticsSweepAt) : null;
    if (lastSweep && Date.now() - lastSweep.getTime() < pollMinutes * 60 * 1000) {
      return;
    }

    const postedTweets = this.tweets.filter((item) => queueType(item) === "post" && item.status === "posted");
    for (const tweet of postedTweets) {
      if (!tweet.url) {
        continue;
      }
      await this.page.goto(`${tweet.url}/analytics`, { waitUntil: "domcontentloaded" });
      tweet.analysis = {
        ...(tweet.analysis ?? {}),
        impressions: await this.readMetric("Impressions"),
        likes: await this.readMetric("Likes"),
        replies: await this.readMetric("Replies"),
        reposts: await this.readMetric("Reposts"),
        lastScrapedAt: nowIso()
      };
    }

    this.runtime.lastAnalyticsSweepAt = nowIso();
  }

  async readMetric(label) {
    const container = this.page.getByText(label, { exact: true }).locator("..");
    const raw = await container.textContent().catch(() => null);
    if (!raw) {
      return null;
    }
    const match = raw.replace(/,/g, "").match(/(\d+(\.\d+)?[KMB]?)/i);
    return match ? match[1] : null;
  }

  async processReplyQueue() {
    const nextAllowedAt = this.runtime.nextReplyNotBefore ? new Date(this.runtime.nextReplyNotBefore) : null;
    if (nextAllowedAt && nextAllowedAt.getTime() > Date.now()) {
      return;
    }

    const nextReply = this.tweets.find((item) => queueType(item) === "reply" && item.status === "queued");
    if (!nextReply) {
      return;
    }

    const account = nextReply.targetAccount ?? this.config.targetAccount;
    await this.page.goto(`https://x.com/${account}`, { waitUntil: "domcontentloaded" });
    const latestTweet = this.page.locator('article[data-testid="tweet"]').first();
    await latestTweet.waitFor({ state: "visible", timeout: 30000 });
    await latestTweet.getByTestId("reply").click();
    const replyComposer = this.page.locator('[data-testid="tweetTextarea_0"]').first();
    await replyComposer.waitFor({ state: "visible", timeout: 30000 });
    await replyComposer.click();
    await this.page.keyboard.type(nextReply.text, {
      delay: randomInt(this.config.typingDelayMsMin ?? 50, this.config.typingDelayMsMax ?? 150)
    });
    await this.page.getByTestId("tweetButton").click();
    nextReply.url = await this.captureLatestProfileTweetUrl().catch(() => nextReply.url ?? null);

    nextReply.status = "replied";
    nextReply.repliedAt = nowIso();

    const minDelay = this.config.replyDelayMinutesMin ?? 2;
    const maxDelay = this.config.replyDelayMinutesMax ?? 5;
    const nextDelayMinutes = randomInt(minDelay, maxDelay);
    this.runtime.nextReplyNotBefore = new Date(Date.now() + nextDelayMinutes * 60 * 1000).toISOString();
  }

  async captureLatestProfileTweetUrl() {
    await this.page.waitForTimeout(4000);
    const profileHref = await this.page
      .locator('a[data-testid="AppTabBar_Profile_Link"]')
      .first()
      .getAttribute("href");
    if (!profileHref) {
      return null;
    }
    await this.page.goto(new URL(profileHref, "https://x.com").toString(), { waitUntil: "domcontentloaded" });
    const permalink = this.page.locator('article[data-testid="tweet"] a[href*="/status/"]').first();
    const href = await permalink.getAttribute("href");
    return href ? new URL(href, "https://x.com").toString() : null;
  }
}
