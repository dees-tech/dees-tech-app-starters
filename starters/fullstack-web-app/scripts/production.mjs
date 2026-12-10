import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const config = JSON.parse(
  readFileSync(new URL("../wrangler.json", import.meta.url), "utf8"),
);
const production = config.env?.production;
const database = production?.d1_databases?.find(({ binding }) => binding === "DB");
const localIds = new Set(config.d1_databases?.map(({ database_id }) => database_id));
const [command, ...flags] = process.argv.slice(2);
const dryRun = command === "deploy" && flags.length === 1 && flags[0] === "--dry-run";

if (!["deploy", "migrate"].includes(command) || (flags.length && !dryRun)) {
  console.error("Use npm run deploy [-- --dry-run] or npm run db:migrate:remote.");
  process.exit(1);
}

if (
  !production?.name ||
  production.name === "fullstack-web-app-production" ||
  production.name === config.name ||
  !database?.database_name ||
  database.database_name === "replace-with-approved-database-name" ||
  !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(database.database_id) ||
  /^0{8}(?:-0{4}){3}-0{12}$/.test(database.database_id) ||
  localIds.has(database.database_id)
) {
  console.error("Set the approved Worker name and production DB name and UUID in wrangler.json.");
  process.exit(1);
}

function npm(args) {
  const result = spawnSync(process.execPath, [process.env.npm_execpath, ...args], {
    env: { ...process.env, CLOUDFLARE_ENV: "production" },
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (command === "migrate") {
  npm([
    "exec", "--", "wrangler", "d1", "migrations", "apply", "DB",
    "--remote", "--env", "production", "--config", "wrangler.json",
  ]);
} else {
  npm(["run", "build"]);
  npm(["exec", "--", "wrangler", "deploy", ...flags]);
}
