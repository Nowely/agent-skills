#!/usr/bin/env node
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { runCli } from "../../keeper/scripts/run.mjs";

export * from "../../keeper/scripts/run.mjs";

const isMain = (() => {
  try { return fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url)); }
  catch { return false; }
})();

if (isMain) runCli(process.argv.slice(2));
