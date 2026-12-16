// Prints each resume HTML to a one-page PDF in public/resume with headless Chrome or Edge.
// Run from the project root: node resume/build.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../public/resume");

/** Source HTML -> served PDF name. Keep in sync with `resumes` in src/data.ts. */
const resumes = {
  "software.html": "Smit_Limbasiya_Resume_Software_Engineering.pdf",
  "genai.html": "Smit_Limbasiya_Resume_Generative_AI.pdf",
  "ai-ml.html": "Smit_Limbasiya_Resume_AI_ML.pdf",
};

const browsers = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = browsers.find((p) => existsSync(p));
if (!browser) throw new Error("No Chrome or Edge found. Set CHROME_PATH to one.");

mkdirSync(outDir, { recursive: true });
// A throwaway profile so the print never touches the user's own browser profile.
const profile = mkdtempSync(join(tmpdir(), "resume-print-"));
try {
  for (const [html, pdf] of Object.entries(resumes)) {
    execFileSync(browser, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--user-data-dir=${profile}`,
      `--print-to-pdf=${join(outDir, pdf)}`,
      pathToFileURL(join(here, html)).href,
    ], { stdio: "ignore" });
    const pages = Math.max(
      ...[...readFileSync(join(outDir, pdf), "latin1").matchAll(/\/Count (\d+)/g)].map((m) => +m[1]),
    );
    console.log(`${html} -> public/resume/${pdf} (${pages} page${pages === 1 ? "" : "s"})`);
    if (pages > 1) process.exitCode = 1;
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}
