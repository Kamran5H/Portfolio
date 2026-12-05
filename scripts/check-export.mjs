import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const root = path.resolve("out");
const walk = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
    );

const FORBIDDEN_PATTERNS = [/TODO/, /FIXME/, /YOUR_ID/, /XXXX/, /lorem/i];

function checkForbiddenPatternsInExport(files) {
  for (const file of files.filter((f) => f.endsWith(".html"))) {
    const html = fs.readFileSync(file, "utf8");
    for (const pattern of FORBIDDEN_PATTERNS) {
      if (pattern.test(html)) {
        throw new Error(
          `Export: Forbidden pattern "${pattern.source}" found in ${path.relative(root, file)}`
        );
      }
    }
  }
}

function checkSectionsVisible(html) {
  const requiredSections = ["research", "work", "contact"];
  for (const id of requiredSections) {
    const sectionRegex = new RegExp(`<([a-zA-Z][a-zA-Z0-9-]*)[^>]*\\bid=["']${id}["'][^>]*>`);
    const match = html.match(sectionRegex);
    if (!match) {
      throw new Error(`Section ${id} not found in HTML`);
    }
    const sectionTag = match[1].toLowerCase();
    const sectionStart = match.index;
    const sectionEnd = sectionStart + match[0].length;

    const hiddenAttrRegex = /\bhidden\b/;
    if (hiddenAttrRegex.test(match[0])) {
      throw new Error(`Section ${id} has hidden attribute`);
    }

    let depth = 0;
    let inReadingPortfolio = false;
    for (let i = 0; i < sectionStart; i++) {
      if (html[i] === "<") {
        const tagMatch = html.slice(i).match(/^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/);
        if (tagMatch) {
          const isClose = tagMatch[1] === "/";
          const tagName = tagMatch[2].toLowerCase();
          const attrs = tagMatch[3];
          
          if (!isClose) {
            if (tagName === "div" && attrs.includes('class="reading-portfolio"')) {
              inReadingPortfolio = true;
            }
            if (!attrs.endsWith("/>") && !["br", "hr", "img", "input", "meta", "link"].includes(tagName)) {
              depth++;
            }
          } else {
            depth--;
            if (tagName === "div" && inReadingPortfolio && depth === 0) {
              inReadingPortfolio = false;
            }
          }
        }
      }
    }

    if (!inReadingPortfolio) {
      throw new Error(`Section ${id} is not inside reading-portfolio`);
    }
  }
}

function checkBlogIndex(blogIndexHtml, files) {
  const blogDir = "content/blog";
  if (!fs.existsSync(blogDir)) return;

  const postFiles = fs.readdirSync(blogDir)
    .filter(f => f.endsWith(".md") && !f.startsWith("drafts"));

  for (const postFile of postFiles) {
    const slug = postFile.replace(/\.md$/, "");
    const postUrl = `/blog/${slug}/`;
    if (!blogIndexHtml.includes(postUrl)) {
      throw new Error(`Blog index missing link to post: ${postUrl}`);
    }

    const postPagePath = path.join(root, "blog", slug, "index.html");
    if (!fs.existsSync(postPagePath)) {
      throw new Error(`Blog post page missing: ${postPagePath}`);
    }

    const postHtml = fs.readFileSync(postPagePath, "utf8");

    const h1Count = (postHtml.match(/<h1[ >]/g) || []).length;
    if (h1Count !== 1) {
      throw new Error(`Blog post ${slug} must have exactly one H1 (found ${h1Count})`);
    }

    if (!postHtml.includes("site-header")) {
      throw new Error(`Blog post ${slug} missing site header`);
    }

    if (postHtml.includes("|---|")) {
      throw new Error(`Blog post ${slug} contains literal table separator`);
    }
  }
}

function checkHomePageMain(homeHtml) {
  const mainCount = (homeHtml.match(/<main[ >]/g) || []).length;
  if (mainCount !== 1) {
    throw new Error(`Home page must have exactly one <main> (found ${mainCount})`);
  }
}

try {
  assert(fs.existsSync(root), "Missing out/; run the production build first.");
  fs.copyFileSync(
    "staticwebapp.config.json",
    path.join(root, "staticwebapp.config.json"),
  );
  const files = walk(root);
  for (const required of [
    "index.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "cv/KAMRAN-ASHRAF-CV.pdf",
    "og-image.png",
    "favicon.ico",
    "staticwebapp.config.json",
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
    assert(
      fs.existsSync(path.join(root, required)),
      "Missing export: " + required,
    );
  const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const artifacts = JSON.parse(
    fs.readFileSync("content/artifacts.json", "utf8"),
  );
  for (const artifact of artifacts) {
    const file = path.join(root, "artifacts", `${artifact.id}.svg`);
    assert(
      fs.existsSync(file),
      "Missing project workflow sheet: " + artifact.id,
    );
    assert(
      fs.readFileSync(file, "utf8").includes("Illustrative workflow study"),
      "Workflow disclosure missing: " + artifact.id,
    );
  }
  const site = JSON.parse(fs.readFileSync("content/site.json", "utf8"));
  assert(
    home.includes(
      `https://wa.me/${site.contactChannels.whatsapp.replace(/\D/g, "")}`,
    ),
    "Missing WhatsApp contact link",
  );
  assert(home.includes(site.contactChannels.wechat), "Missing WeChat ID");
  for (const id of [
    "main-content",
    "top",
    "research",
    "background",
    "work",
    "stack",
    "lab",
    "contact",
  ])
    assert(
      home.includes('id="' + id + '"'),
      "Missing navigation target: " + id,
    );
  assert(
    (home.match(/<h1[ >]/g) || []).length === 1,
    "Home must have exactly one H1",
  );
  assert(
    home.includes("application/ld+json") && home.includes('rel="canonical"'),
    "Missing search metadata",
  );

  checkSectionsVisible(home);

  checkHomePageMain(home);

  const blogIndexPath = path.join(root, "blog", "index.html");
  if (fs.existsSync(blogIndexPath)) {
    const blogIndexHtml = fs.readFileSync(blogIndexPath, "utf8");
    checkBlogIndex(blogIndexHtml, files);
  }

  checkForbiddenPatternsInExport(files);

  for (const file of files.filter((f) => f.endsWith(".html"))) {
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(
      /(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g,
    )) {
      if (match[1].startsWith("//")) continue;
      const target = path.resolve(root, "." + decodeURIComponent(match[1]));
      assert(
        target === root || target.startsWith(root + path.sep),
        "Export link escapes the site",
      );
      assert(
        [target, target + ".html", path.join(target, "index.html")].some((p) =>
          fs.existsSync(p),
        ),
        "Broken local asset/link: " + match[1],
      );
    }
  }
  assert(
    !files.some((f) =>
      /(?:^|[\\/])(?:(?:private_upload|scratch|\.git)(?:[\\/]|$)|\.env(?:\.|$))/.test(
        f,
      ),
    ),
    "Private staging included in export",
  );
  const exportedImages = walk(path.join(root, "images"))
    .map((p) => path.relative(path.join(root, "images"), p).replace(/\\/g, "/"))
    .sort();
  const expectedImages = [
    "certificate-presentation.jpg",
    "kamran-portrait-4k.png",
    "optimized/certificate-presentation.avif",
    "optimized/certificate-presentation.webp",
    "optimized/kamran-portrait-480.avif",
    "optimized/kamran-portrait-480.webp",
    "optimized/kamran-portrait-800.avif",
    "optimized/kamran-portrait-800.webp",
    "optimized/kamran-portrait-1200.avif",
    "optimized/kamran-portrait-1200.webp",
  ].sort();
  assert.deepEqual(
    exportedImages,
    expectedImages,
    "Unexpected orphan images in export: " + exportedImages.join(", "),
  );

  // Check for unreferenced artifact files
  const exportedArtifacts = walk(path.join(root, "artifacts"))
    .map((p) => path.relative(path.join(root, "artifacts"), p).replace(/\\/g, "/"))
    .filter((f) => f.endsWith(".svg"))
    .sort();
  const artifactsData = JSON.parse(fs.readFileSync("content/artifacts.json", "utf8"));
  const expectedArtifacts = artifactsData.map((a) => `${a.id}.svg`).sort();
  assert.deepEqual(
    exportedArtifacts,
    expectedArtifacts,
    "Unexpected orphan artifacts in export: " +
      exportedArtifacts.filter((a) => !expectedArtifacts.includes(a)).join(", "),
  );

  console.log(
    "Static export verified: page structure, metadata, navigation, local assets, CV, true 404, and Azure configuration.",
  );
} catch (error) {
  console.error("Export validation failed:", error.message);
  process.exitCode = 1;
}
