import { useEffect, useState } from "react";

type Status =
  | { state: "loading" }
  | { state: "ready"; message: string }
  | { state: "error" };

export function App() {
  const [status, setStatus] = useState<Status>({ state: "loading" });

  useEffect(() => {
    const request = new AbortController();

    async function readDemoStatus() {
      try {
        const response = await fetch("/api/demo-status", {
          signal: request.signal,
        });
        if (!response.ok) throw new Error("Status request failed.");

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("message" in result) ||
          typeof result.message !== "string"
        ) {
          throw new Error("Invalid status response.");
        }

        if (!request.signal.aborted) {
          setStatus({ state: "ready", message: result.message });
        }
      } catch {
        if (!request.signal.aborted) setStatus({ state: "error" });
      }
    }

    void readDemoStatus();
    return () => request.abort();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="topbar">
        <div className="shell">Dee’s Technologies workshop starter</div>
      </header>
      <main id="main-content" className="shell workspace" tabIndex={-1}>
        <section className="panel" aria-labelledby="app-title">
          <h1 id="app-title">Full-stack web app</h1>
          <p>Define your first user journey in the product specification.</p>
          <h2>Database connection</h2>
          <p role="status">
            {status.state === "loading" && "Checking the demo database…"}
            {status.state === "ready" && status.message}
            {status.state === "error" &&
              "Demo status is unavailable. For local development, run the database migration and reload."}
          </p>
        </section>
      </main>
    </>
  );
}
