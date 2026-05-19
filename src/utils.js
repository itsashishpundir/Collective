import { promises as fs } from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

export const rootDir = process.cwd();
export const dataDir = path.join(rootDir, "data");
export const tweetsPath = path.join(rootDir, "tweets.json");
export const tweetsExamplePath = path.join(dataDir, "tweets.example.json");
export const configPath = path.join(dataDir, "config.json");
export const runtimePath = path.join(dataDir, "runtime.json");
export const sessionPath = path.join(dataDir, "session.json");

export async function ensureJsonFile(filePath, fallbackValue) {
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallbackValue, null, 2));
  }
}

export async function readJson(filePath, fallbackValue) {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === "ENOENT") {
      return fallbackValue;
    }
    throw error;
  }
}

export async function writeJson(filePath, value) {
  await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

export async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function promptEnter(message) {
  const rl = readline.createInterface({ input, output });
  try {
    await rl.question(`${message}\n`);
  } finally {
    rl.close();
  }
}

export function nowIso() {
  return new Date().toISOString();
}
