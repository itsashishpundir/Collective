# My Social Media Agent

Playwright automation for posting, scraping analytics, reply farming, and session refresh handling on X.

## Setup

1. Install dependencies with `npm install`.
2. Update the root `tweets.json` queue file.
3. Update `data/config.json` with your target account and timing preferences.
4. Run `npm start`.

## Session bootstrap

The agent persists browser auth in `data/session.json`.

If the session expires and X redirects to login, the agent launches a visible browser window, pauses, and waits for manual login. After you complete login, press Enter in the terminal and the session file is saved before the scheduler resumes.

## Data files

- `tweets.json`: posting and reply queue items.
- `data/runtime.json`: scheduler cursor state.
- `data/session.json`: persisted Playwright storage state.
- `data/config.json`: target account and timing config.
