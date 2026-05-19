import { promises as fs } from "node:fs";
import { TwitterAutomation } from "./twitterBot.js";
import {
  configPath,
  ensureJsonFile,
  runtimePath,
  tweetsExamplePath,
  tweetsPath
} from "./utils.js";

await ensureJsonFile(configPath, {
  targetAccount: "openai",
  analyticsPollMinutes: 30,
  replyDelayMinutesMin: 2,
  replyDelayMinutesMax: 5,
  typingDelayMsMin: 50,
  typingDelayMsMax: 150,
  loopPauseMs: 45000,
  headless: true
});
await ensureJsonFile(runtimePath, {
  nextReplyNotBefore: null,
  lastAnalyticsSweepAt: null
});

try {
  await fs.access(tweetsPath);
} catch {
  const sample = await fs.readFile(tweetsExamplePath, "utf8");
  await fs.writeFile(tweetsPath, sample);
}

const bot = new TwitterAutomation();

process.on("SIGINT", async () => {
  await bot.close();
  process.exit(0);
});

try {
  await bot.init();
  await bot.runLoop();
} catch (error) {
  console.error(error);
  await bot.close();
  process.exit(1);
}
