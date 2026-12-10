export function App() {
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
          <h1 id="app-title">Standalone web app</h1>
          <p>
            Define your first user journey in the product specification, then
            replace this panel with the interface your user needs.
          </p>
        </section>
      </main>
    </>
  );
}
