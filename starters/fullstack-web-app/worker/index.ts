import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();
const unavailable = { error: "Demo status is unavailable." };

app.get("/api/demo-status", async (context) => {
  context.header("Cache-Control", "no-store");
  const row = await context.env.DB.prepare(
    "SELECT message FROM demo_status WHERE id = ?",
  )
    .bind(1)
    .first<{ message: string }>();

  if (!row) return context.json(unavailable, 503);

  return context.json(row);
});

app.notFound((context) => context.json({ error: "Route not found." }, 404));

app.onError((_error, context) => {
  console.error(JSON.stringify({ event: "worker_request_failed" }));
  context.header("Cache-Control", "no-store");
  return context.json(unavailable, 503);
});

export default app;
