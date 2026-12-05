import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const validator = path.join(root, "scripts/check-export.mjs");
function fixture(run) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-export-"));
  try {
    fs.cpSync(path.join(root, "content"), path.join(temp, "content"), {
      recursive: true,
    });
    fs.copyFileSync(
      path.join(root, "staticwebapp.config.json"),
      path.join(temp, "staticwebapp.config.json"),
    );
    const artifacts = JSON.parse(
      fs.readFileSync(path.join(root, "content/artifacts.json"), "utf8"),
    );
    const site = JSON.parse(
      fs.readFileSync(path.join(root, "content/site.json"), "utf8"),
    );

    const blogDir = path.join(root, "content", "blog");
    const realPostFiles = fs.existsSync(blogDir)
      ? fs.readdirSync(blogDir).filter(f => f.endsWith(".md") && !f.startsWith("drafts"))
      : [];

    const write = (file, value = "fixture") => {
      const target = path.join(temp, "out", file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, value);
    };
    for (const file of [
      "404.html",
      "robots.txt",
      "sitemap.xml",
      "cv/KAMRAN-ASHRAF-CV.pdf",
      "og-image.png",
      "favicon.ico",
      "images/certificate-presentation.jpg",
      "images/kamran-portrait-4k.png",
      "images/optimized/certificate-presentation.avif",
      "images/optimized/certificate-presentation.webp",
      "images/optimized/kamran-portrait-480.avif",
      "images/optimized/kamran-portrait-480.webp",
      "images/optimized/kamran-portrait-800.avif",
      "images/optimized/kamran-portrait-800.webp",
      "images/optimized/kamran-portrait-1200.avif",
      "images/optimized/kamran-portrait-1200.webp",
    ])
      write(file);
    for (const artifact of artifacts)
      write(`artifacts/${artifact.id}.svg`, "Illustrative workflow study");
    write(
      "index.html",
      `<html><head><link rel="canonical" href="${site.siteUrl}/"><script type="application/ld+json">{}</script></head><body><div class="reading-portfolio"><main><h1>Portfolio fixture</h1>${["main-content", "top", "research", "background", "work", "stack", "lab", "contact"].map((id) => `<section id="${id}"></section>`).join("")}</main></div><a href="https://wa.me/${site.contactChannels.whatsapp.replace(/\D/g, "")}">WhatsApp</a><p>${site.contactChannels.wechat}</p></body></html>`,
    );

    const blogIndexLinks = realPostFiles
      .map(f => `<a href="/blog/${f.replace(/\.md$/, "")}/">${f.replace(/\.md$/, "")}</a>`)
      .join("");
    write(
      "blog/index.html",
      `<html><head></head><body><div class="reading-portfolio"><main><h1>Blog</h1>${blogIndexLinks}</main></div></body></html>`,
    );

    for (const postFile of realPostFiles) {
      const slug = postFile.replace(/\.md$/, "");
      write(
        `blog/${slug}/index.html`,
        `<html><head></head><body><div class="reading-portfolio"><main class="site-header"><h1>${slug}</h1></main></div></body></html>`,
      );
    }

    const validate = () =>
      spawnSync(process.execPath, [validator], { cwd: temp, encoding: "utf8" });
    run({ validate, temp });
  } finally {
    const resolved = path.resolve(temp);
    assert(
      resolved.startsWith(
        path.resolve(os.tmpdir()) + path.sep + "portfolio-export-",
      ),
    );
    fs.rmSync(resolved, { recursive: true, force: true });
  }
}

test("a complete static export passes and receives the actual hosting config", () =>
  fixture(({ validate, temp }) => {
    const result = validate();
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(
      JSON.parse(
        fs.readFileSync(path.join(temp, "out/staticwebapp.config.json")),
      ),
      JSON.parse(fs.readFileSync(path.join(root, "staticwebapp.config.json"))),
    );
  }));

test("every project workflow must be included in the public export", () =>
  fixture(({ validate, temp }) => {
    fs.unlinkSync(path.join(temp, "out/artifacts/reviewforge.svg"));
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Missing project workflow sheet/);
  }));

test("a missing certificate photo cannot pass the release check", () =>
  fixture(({ validate, temp }) => {
    fs.unlinkSync(path.join(temp, "out/images/certificate-presentation.jpg"));
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Missing export: images/);
  }));

test("export fails if HTML contains TODO placeholder", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    const html = fs.readFileSync(indexPath, "utf8");
    fs.writeFileSync(indexPath, html.replace("<h1>Portfolio fixture</h1>", "<h1>Portfolio fixture</h1><p>TODO: finish</p>"));
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Forbidden pattern "TODO"/);
  }));

test("export fails if HTML contains FIXME placeholder", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    const html = fs.readFileSync(indexPath, "utf8");
    fs.writeFileSync(indexPath, html.replace("<h1>Portfolio fixture</h1>", "<h1>Portfolio fixture</h1><p>FIXME: fix this</p>"));
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Forbidden pattern "FIXME"/);
  }));

test("export fails if HTML contains YOUR_ID placeholder", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    const html = fs.readFileSync(indexPath, "utf8");
    fs.writeFileSync(indexPath, html.replace("<h1>Portfolio fixture</h1>", "<h1>Portfolio fixture</h1><p>YOUR_ID here</p>"));
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Forbidden pattern "YOUR_ID"/);
  }));

test("export fails if HTML contains XXXX placeholder", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    const html = fs.readFileSync(indexPath, "utf8");
    fs.writeFileSync(indexPath, html.replace("<h1>Portfolio fixture</h1>", "<h1>Portfolio fixture</h1><p>XXXX</p>"));
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Forbidden pattern "XXXX"/);
  }));

test("export fails if HTML contains lorem ipsum", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    const html = fs.readFileSync(indexPath, "utf8");
    fs.writeFileSync(indexPath, html.replace("<h1>Portfolio fixture</h1>", "<h1>Portfolio fixture</h1><p>lorem ipsum dolor</p>"));
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Forbidden pattern "lorem"/i);
  }));

test("reading content sections are visible in static export (no hidden ancestor)", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    let html = fs.readFileSync(indexPath, "utf8");
    html = html.replace('id="research"', 'id="research" hidden');
    fs.writeFileSync(indexPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Section research has hidden attribute/);
  }));

test("work section is visible in static export", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    let html = fs.readFileSync(indexPath, "utf8");
    html = html.replace('id="work"', 'id="work" hidden');
    fs.writeFileSync(indexPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Section work has hidden attribute/);
  }));

test("contact section is visible in static export", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    let html = fs.readFileSync(indexPath, "utf8");
    html = html.replace('id="contact"', 'id="contact" hidden');
    fs.writeFileSync(indexPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Section contact has hidden attribute/);
  }));

test("home page has exactly one main element", () =>
  fixture(({ validate, temp }) => {
    const indexPath = path.join(temp, "out/index.html");
    let html = fs.readFileSync(indexPath, "utf8");
    html = html.replace("<main>", "<main><main>");
    fs.writeFileSync(indexPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /exactly one <main>/);
  }));

const REAL_POST_SLUG = "2026-12-04-quantum-espresso-dft-workflow";

test("blog index links to all non-draft posts", () =>
  fixture(({ validate, temp }) => {
    const blogIndexPath = path.join(temp, "out/blog/index.html");
    let html = fs.readFileSync(blogIndexPath, "utf8");
    html = html.replace(`/blog/${REAL_POST_SLUG}/`, '');
    fs.writeFileSync(blogIndexPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Blog index missing link to post/);
  }));

test("blog post page exists and has one h1", () =>
  fixture(({ validate, temp }) => {
    const blogPostPath = path.join(temp, "out/blog", REAL_POST_SLUG, "index.html");
    let html = fs.readFileSync(blogPostPath, "utf8");
    html = html.replace(`<h1>${REAL_POST_SLUG}</h1>`, `<h1>${REAL_POST_SLUG}</h1><h1>Extra</h1>`);
    fs.writeFileSync(blogPostPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /must have exactly one H1/);
  }));

test("blog post page has site header", () =>
  fixture(({ validate, temp }) => {
    const blogPostPath = path.join(temp, "out/blog", REAL_POST_SLUG, "index.html");
    let html = fs.readFileSync(blogPostPath, "utf8");
    html = html.replace("site-header", "missing-header");
    fs.writeFileSync(blogPostPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /missing site header/);
  }));

test("blog post page rejects table separator", () =>
  fixture(({ validate, temp }) => {
    const blogPostPath = path.join(temp, "out/blog", REAL_POST_SLUG, "index.html");
    let html = fs.readFileSync(blogPostPath, "utf8");
    html = html.replace("</main>", "|---|</main>");
    fs.writeFileSync(blogPostPath, html);
    const result = validate();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /literal table separator/);
  }));
