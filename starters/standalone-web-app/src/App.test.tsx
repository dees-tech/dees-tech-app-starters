import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("the starter shell", () => {
  it("renders a main landmark and an app heading", () => {
    const html = renderToStaticMarkup(<App />);

    expect(html).toContain('<main id="main-content"');
    expect(html).toContain('<h1 id="app-title">Standalone web app</h1>');
  });

  it("provides a keyboard skip link that targets the main landmark", () => {
    const html = renderToStaticMarkup(<App />);

    expect(html).toContain('href="#main-content"');
    expect(html).toContain("Skip to main content");
  });
});
