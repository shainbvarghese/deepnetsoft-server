/* eslint-disable no-console */
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const npmExecPath = process.env.npm_execpath;

if (!npmExecPath) {
  console.error("[postinstall] Missing `npm_execpath` env var.");
  process.exit(1);
}

function run(cmd) {
  execSync(cmd, { stdio: "inherit", shell: true });
}

function hasNodeModules(prefix) {
  return fs.existsSync(path.join(prefix, "node_modules"));
}

if (!hasNodeModules(path.join(__dirname, "..", "server"))) {
  run(`"${npmExecPath}" --prefix ./server install`);
} else {
  console.log("[postinstall] /server node_modules already present, skipping install.");
}

if (!hasNodeModules(path.join(__dirname, "..", "client"))) {
  run(`"${npmExecPath}" --prefix ./client install`);
} else {
  console.log("[postinstall] /client node_modules already present, skipping install.");
}

