import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import matter from "gray-matter";

const read = (name) =>
  JSON.parse(fs.readFileSync(path.join("content", name + ".json"), "utf8"));

const BLOG_DIR = path.join("content", "blog");
const validCategories = ["Curricular", "Co-curricular"];

const FORBIDDEN_PATTERNS = [/TODO/, /FIXME/, /YOUR_ID/, /XXXX/, /lorem/i];

function checkForbiddenPatterns(dir, label) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir, { withFileTypes: true, recursive: true });
  for (const entry of files) {
    if (!entry.isFile()) continue;
    const fullPath = entry.parentPath ? path.join(entry.parentPath, entry.name) : path.join(dir, entry.name);
    if (!fullPath.endsWith(".md") && !fullPath.endsWith(".json")) continue;
    const content = fs.readFileSync(fullPath, "utf8");
    for (const pattern of FORBIDDEN_PATTERNS) {
      if (pattern.test(content)) {
        throw new Error(
          `${label}: Forbidden pattern "${pattern.source}" found in ${path.relative(process.cwd(), fullPath)}`
        );
      }
    }
  }
}

function validateBlogPosts() {
  if (!fs.existsSync(BLOG_DIR)) return;

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));

  for (const file of files) {
    const fullPath = path.join(BLOG_DIR, file);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);

    assert(data.title, `${file}: title is required`);
    assert(typeof data.title === "string" && data.title.trim(), `${file}: title must be non-empty text`);

    assert(data.date, `${file}: date is required`);
    assert(typeof data.date === "string", `${file}: date must be a string`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(data.date), `${file}: date must be ISO format (YYYY-MM-DD)`);

    assert(data.category, `${file}: category is required`);
    assert(validCategories.includes(data.category), `${file}: category must be one of ${validCategories.join(", ")}`);

    assert(data.excerpt, `${file}: excerpt is required`);
    assert(typeof data.excerpt === "string" && data.excerpt.trim(), `${file}: excerpt must be non-empty text`);

    assert(data.tags, `${file}: tags array is required`);
    assert(Array.isArray(data.tags), `${file}: tags must be an array`);
    assert(data.tags.length > 0, `${file}: tags array must not be empty`);
    data.tags.forEach((tag, i) => {
      assert(typeof tag === "string" && tag.trim(), `${file}: tags[${i}] must be non-empty text`);
    });
  }
}
const text = (value, label) =>
  assert(
    typeof value === "string" && value.trim(),
    label + " must be non-empty text",
  );
const list = (value, label) =>
  assert(
    Array.isArray(value) && value.length,
    label + " must be a non-empty array",
  );
const url = (value, label) => {
  const u = new URL(value);
  assert(u.protocol === "https:", label + " must use HTTPS");
};
const unique = (items, label) => {
  const ids = items.map((i) => i.id);
  assert(new Set(ids).size === ids.length, label + " contains duplicate ids");
};
const statuses = ["LIVE", "PRODUCTION", "OPEN SOURCE", "PRIVATE"];
const categories = ["Research", "Browser", "Automation", "Desktop", "AI"];

try {
  validateBlogPosts();

  checkForbiddenPatterns("content", "Content");

  const site = read("site"),
    projects = read("projects"),
    lab = read("lab"),
    vault = read("vault"),
    research = read("research"),
    artifacts = read("artifacts"),
    credentials = read("credentials");
  for (const field of ["first", "middle", "last", "urdu"])
    text(site.name[field], "name." + field);
  assert(
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email),
    "Invalid contact email",
  );
  url(site.siteUrl, "siteUrl");
  assert(
    /^\+[1-9]\d{9,14}$/.test(site.contactChannels?.whatsapp),
    "WhatsApp must use international +digits format",
  );
  text(site.contactChannels?.wechat, "WeChat ID");
  list(site.socials, "socials");
  site.socials.forEach((s) => {
    text(s.label, "social label");
    url(s.href, s.label);
  });
  assert(site.cv.pdf.startsWith("/cv/"), "Public CV must be in /cv/");
  assert(
    fs.existsSync(path.join("public", site.cv.pdf)),
    "Public CV file is missing",
  );
  assert(
    fs
      .readFileSync(path.join("public", site.cv.pdf))
      .subarray(0, 5)
      .toString() === "%PDF-",
    "CV must be a PDF",
  );
  list(site.focus, "focus");
  list(site.path, "path");
  list(site.stack, "stack");
  site.path.forEach((item) =>
    ["years", "title", "where"].forEach((key) =>
      text(item[key], "timeline." + key),
    ),
  );
  site.stack.forEach((group) => {
    text(group.group, "stack group");
    text(group.note, "stack context");
    list(group.tools, "tools");
    group.tools.forEach((t) => text(t, "tool"));
  });
  for (const [label, entries] of Object.entries({
    projects,
    lab,
    vault,
    research,
    artifacts,
    credentials,
  })) {
    list(entries, label);
    unique(entries, label);
    entries.forEach((item) => {
      text(item.id, label + " id");
      assert(/^[a-z0-9-]+$/.test(item.id), "Invalid id: " + item.id);
    });
  }
  const targets = new Set(vault.map((v) => v.id));
  vault.forEach((item) =>
    ["label", "group", "blurb"].forEach((k) =>
      text(item[k], item.id + "." + k),
    ),
  );
  credentials.forEach((c) => {
    ["group", "title", "issuer", "date"].forEach((k) =>
      text(c[k], c.id + "." + k),
    );
    assert(
      typeof c.onRequest === "boolean",
      c.id + ".onRequest must be true or false",
    );
    if (c.onRequest)
      assert(
        targets.has(c.id) || targets.has("certificates-bundle"),
        c.id + " needs a request target",
      );
  });
  projects.forEach((p) => {
    ["name", "hook", "discipline"].forEach((k) => text(p[k], p.id + "." + k));
    assert(statuses.includes(p.status), "Unknown project status");
    list(p.stack, p.id + " stack");
    assert(p.live || p.repo, p.id + " needs a public evidence link");
    if (p.live) url(p.live, p.id);
    if (p.repo) url(p.repo, p.id);
    ["problem", "architecture", "impact"].forEach((k) =>
      text(p.deepDive?.[k], p.id + "." + k),
    );
    list(p.deepDive.highlights, p.id + " highlights");
  });
  lab.forEach((item) => {
    ["name", "line", "lang"].forEach((k) => text(item[k], item.id + "." + k));
    assert(
      statuses.includes(item.status) && categories.includes(item.category),
      "Unknown collection status/category: " + item.id,
    );
    if (item.repo) url(item.repo, item.id);
    else
      assert(
        item.locked && targets.has(item.id),
        item.id + " needs a repo or request target",
      );
    if (item.locked)
      assert(
        !item.repo && item.status === "PRIVATE",
        "Private item must not expose a source link",
      );
  });
  research.forEach((item) => {
    ["category", "title", "status", "summary"].forEach((k) =>
      text(item[k], item.id + "." + k),
    );
    list(item.methods, item.id + " methods");
    assert(
      targets.has(item.vaultTargetId),
      item.id + " points at a missing request target",
    );
  });
  const allProjects = [...projects, ...lab];
  unique(allProjects, "combined projects");
  const projectIds = allProjects.map((p) => p.id).sort();
  assert.deepEqual(
    artifacts.map((a) => a.id).sort(),
    projectIds,
    "Every project must have exactly one artifact",
  );
  const kinds = [
    "papers",
    "community",
    "checklist",
    "document",
    "molecule",
    "browser",
    "sidebar",
    "compare",
    "table",
    "chart",
    "type",
    "code",
    "media",
    "board",
    "mail",
  ];
  artifacts.forEach((a) => {
    text(a.label, a.id + " artifact label");
    text(a.note, a.id + " preview disclosure");
    assert(kinds.includes(a.kind), "Unknown artifact visual: " + a.id);
    assert(
      Array.isArray(a.stages) && a.stages.length === 3,
      a.id + " artifact needs three stages",
    );
    assert(
      new Set(a.stages.map((s) => s.label)).size === 3,
      a.id + " artifact needs unique stage labels",
    );
    a.stages.forEach((s) => {
      ["label", "title", "detail"].forEach((key) =>
        text(s[key], a.id + " stage " + key),
      );
      if (s.mode)
        assert(
          kinds.includes(s.mode),
          "Unknown artifact stage visual: " + a.id,
        );
      list(s.items, a.id + " sample items");
      s.items.forEach((item) => text(item, a.id + " sample item"));
    });
  });
  console.log(
    "Content verified: profile, messaging contacts, CV, links, project evidence, all project artifacts, research and request references.",
  );
} catch (error) {
  console.error("Content validation failed:", error.message);
  process.exitCode = 1;
}
