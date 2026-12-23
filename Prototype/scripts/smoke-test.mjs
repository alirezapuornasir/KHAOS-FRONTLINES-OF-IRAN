import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = process.cwd();
const source = readFileSync(resolve(root, "src/main.js"), "utf8");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const requiredIds = [...source.matchAll(/querySelector\(["']#([\w-]+)["']\)/g)].map((m) => m[1]);
const missing = [...new Set(requiredIds)].filter((id) => !html.includes('id="' + id + '"') && !html.includes("id='" + id + "'"));
if (missing.length) {
  console.error("Missing DOM elements:", missing.join(", "));
  process.exitCode = 1;
} else {
  console.log("PASS: all statically queried DOM IDs exist in index.html");
}
for (const file of ["src/main.js", "src/materials.js", "electron/main.cjs", "vite.config.js"]) {
  const result = spawnSync(process.execPath, ["--check", file], { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    console.error("FAIL: syntax check", file, result.stderr || result.stdout);
    process.exitCode = 1;
  } else {
    console.log("PASS: syntax", file);
  }
}
for (const token of ["function interactWorld", "function saveGame", "function loadGame", "function updateNPC", "function startAmbience", "function applyGraphicsQuality", "ultra:{pixelRatio:1.8", "new Sky()", "new SSAOPass(scene,camera,innerWidth,innerHeight)", "new UnrealBloomPass("]) {
  if (!source.includes(token)) {
    console.error("Missing expected game system:", token);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log("PASS: KHAOS smoke checks complete");
