// Keeps untrusted HTML out of the pages. The CSP blocks an injected inline script (src/lib/csp.ts),
// but not injected markup such as a link or a form. React and Astro escape everything they render
// except dangerouslySetInnerHTML and set:html, so the first is allowed only in the files listed in
// ALLOWED, where each sink is fed hostile input below, and the second nowhere.
// The scan reads the TypeScript AST: a mention in a comment or in JSX text does not count.
// A dependency that renders raw HTML internally is outside the scan; review one before adding it.
import { readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { JsonLd } from "@/components/json-ld";
import { renderMarkdown } from "@/engine/markdown/render";

const ROOT = resolve(__dirname, "../..");

/** The only files allowed to use dangerouslySetInnerHTML, each with why its HTML is trusted. */
const ALLOWED: Record<string, string> = {
  "src/components/json-ld.tsx": "JSON-LD helper: JSON.stringify output with every < escaped",
  "src/components/article-body.tsx": "article body from renderMarkdown, which drops raw HTML",
  "src/views/comparison.tsx": "comparison body from renderMarkdown, which drops raw HTML",
};

const SCRIPT_KINDS: Record<string, ts.ScriptKind> = {
  ".ts": ts.ScriptKind.TS,
  ".mts": ts.ScriptKind.TS,
  ".cts": ts.ScriptKind.TS,
  ".tsx": ts.ScriptKind.TSX,
  ".js": ts.ScriptKind.JS,
  ".mjs": ts.ScriptKind.JS,
  ".cjs": ts.ScriptKind.JS,
  ".jsx": ts.ScriptKind.JSX,
};

/** Every file under `dir` except tests, which never reach the pages. */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && !/\.test\.[cm]?[jt]sx?$/.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name));
}

const SOURCE_FILES = sourceFiles(join(ROOT, "src"));

/**
 * True when the code names `name` as an identifier or a string: a JSX attribute, an object key,
 * an import specifier. Comments and JSX text do not count.
 */
function codeNames(code: string, ext: string, name: string): boolean {
  const source = ts.createSourceFile(`x${ext}`, code, ts.ScriptTarget.Latest, false, SCRIPT_KINDS[ext]);
  const visit = (node: ts.Node): boolean =>
    ((ts.isIdentifier(node) || ts.isStringLiteralLike(node)) && node.text === name) ||
    ts.forEachChild(node, visit) === true;
  return visit(source);
}

function fileNames(file: string, name: string): boolean {
  return codeNames(readFileSync(file, "utf8"), extname(file), name);
}

describe("dangerouslySetInnerHTML", () => {
  const users = SOURCE_FILES.filter((file) => extname(file) in SCRIPT_KINDS)
    .filter((file) => fileNames(file, "dangerouslySetInnerHTML"))
    .map((file) => relative(ROOT, file).split(sep).join("/"));

  it("appears only in allowlisted files", () => {
    expect(users.filter((file) => !(file in ALLOWED))).toEqual([]);
  });

  it("is still used by every allowlisted file (no stale entries)", () => {
    expect(Object.keys(ALLOWED).filter((file) => !users.includes(file))).toEqual([]);
  });

  it("is detected in code but not in comments or JSX text", () => {
    const prop = "dangerouslySetInnerHTML";
    expect(codeNames("<div dangerouslySetInnerHTML={{ __html: x }} />", ".tsx", prop)).toBe(true);
    expect(codeNames('createElement("div", { dangerouslySetInnerHTML: { __html: x } })', ".js", prop)).toBe(true);
    expect(codeNames('const props = { ["dangerouslySetInnerHTML"]: html };', ".ts", prop)).toBe(true);
    expect(codeNames("// dangerouslySetInnerHTML is not used here\nexport {};", ".ts", prop)).toBe(false);
    expect(codeNames("const p = <p>dangerouslySetInnerHTML</p>;", ".tsx", prop)).toBe(false);
  });
});

describe("set:html", () => {
  it("is not used in any Astro file", () => {
    const astroFiles = SOURCE_FILES.filter((file) => extname(file) === ".astro");
    expect(astroFiles.length).toBeGreaterThan(0);
    expect(astroFiles.filter((file) => readFileSync(file, "utf8").includes("set:html"))).toEqual([]);
  });
});

describe("JSON-LD (src/components/json-ld.tsx)", () => {
  it("never lets a string close the script element or open a comment", () => {
    const data = {
      "@type": "BlogPosting",
      headline: "</script><script>alert(1)</script>",
      keywords: ["</SCRIPT >", "<!--<script>", "-->"],
    };
    const html = renderToStaticMarkup(<JsonLd data={data} />);
    const match = /^<script type="application\/ld\+json">([\s\S]*)<\/script>$/.exec(html);
    expect(match).not.toBeNull();
    const body = match?.[1] ?? "";
    expect(body).not.toMatch(/<\/script/i);
    expect(body).not.toContain("<!--");
    expect(body).not.toContain("<");
    // Crawlers still read the same data.
    expect(JSON.parse(body)).toEqual(data);
  });
});

describe("Markdown renderer (src/engine/markdown/render.ts)", () => {
  it.each([
    "<script>alert(1)</script>",
    "<img src=x onerror=alert(1)>",
    '<svg onload="alert(1)"></svg>',
    '<iframe src="javascript:alert(1)"></iframe>',
  ])("drops raw HTML: %s", (raw) => {
    for (const markdown of [raw, `Text ${raw} inline.`, `:::fact\n${raw}\n:::`]) {
      const html = renderMarkdown(markdown);
      expect(html).not.toContain(raw);
      expect(html).not.toMatch(/<(script|img|svg|iframe)\b/i);
      expect(html).not.toMatch(/<[^>]*\son[a-z]+\s*=/i);
    }
  });

  it("does not enable allowDangerousHtml or use rehype-raw", () => {
    const renderer = join(ROOT, "src/engine/markdown/render.ts");
    expect(fileNames(renderer, "allowDangerousHtml")).toBe(false);
    expect(fileNames(renderer, "rehype-raw")).toBe(false);
  });
});
