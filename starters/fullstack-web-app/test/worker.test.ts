import { applyD1Migrations, type D1Migration } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { beforeAll, expect, it } from "vitest";

declare global {
  namespace Cloudflare {
    interface Env {
      TEST_MIGRATIONS: D1Migration[];
    }
  }
}

beforeAll(async () => {
  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
});

it("reads the seeded synthetic value from D1", async () => {
  const response = await exports.default.fetch("https://example.test/api/demo-status");
  expect(response.status).toBe(200);
  expect(response.headers.get("cache-control")).toBe("no-store");
  expect(await response.json()).toEqual({ message: "Your app is connected to its database." });
});

it("reflects a database update on a subsequent request", async () => {
  await env.DB.prepare("UPDATE demo_status SET message = ? WHERE id = ?")
    .bind("Updated synthetic value.", 1)
    .run();

  try {
    const response = await exports.default.fetch("https://example.test/api/demo-status");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: "Updated synthetic value." });
  } finally {
    await env.DB.prepare("UPDATE demo_status SET message = ? WHERE id = ?")
      .bind("Your app is connected to its database.", 1)
      .run();
  }
});

it("returns a JSON 404 for missing routes and does not expose a write route", async () => {
  for (const [path, method] of [["/api/missing", "GET"], ["/api/demo-status", "POST"]]) {
    const response = await exports.default.fetch(`https://example.test${path}`, { method });
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "Route not found." });
  }
});

it("reports unavailable when the synthetic row is missing", async () => {
  await env.DB.prepare("DELETE FROM demo_status WHERE id = ?").bind(1).run();

  try {
    const response = await exports.default.fetch("https://example.test/api/demo-status");
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "Demo status is unavailable." });
  } finally {
    await env.DB.prepare("INSERT INTO demo_status (id, message) VALUES (?, ?)")
      .bind(1, "Your app is connected to its database.")
      .run();
  }
});
