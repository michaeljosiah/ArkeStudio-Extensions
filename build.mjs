import assert from "node:assert/strict";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const sdk = (...args) => JSON.parse(execFileSync(process.execPath,
  [fileURLToPath(new URL("./node_modules/@arke-studio/extension-sdk/dist/cli.js", import.meta.url)), ...args], { encoding: "utf8" }));
const out = process.argv[2] ?? "out";
const folders = readdirSync("packs").sort();
assert.equal(folders.length, 5);
mkdirSync(out);
const inventory = folders.map(id => {
  const folder = "packs/" + id;
  const file = out + "/" + id + ".arke-extension";
  const manifest = JSON.parse(readFileSync(folder + "/extension.json"));
  assert.equal(manifest.id, id);
  const checked = sdk("validate", folder);
  assert.deepEqual(sdk("pack", folder, "--out", file), checked);
  assert.deepEqual(sdk("inspect", file), checked);
  const bytes = statSync(file).size;
  assert(bytes <= 3 * 1024 * 1024);
  return { ...checked, name: manifest.name, bytes };
});
writeFileSync(out + "/inventory.json", JSON.stringify(inventory, null, 2) + "\n");
console.table(inventory.map(({ id, version, bytes, sha256 }) => ({ id, version, bytes, sha256 })));
