import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const source = fs.readFileSync(
  new URL("../components/Nav.tsx", import.meta.url),
  "utf8",
);
const links = [...source.matchAll(/\["([^"]+)",\s*"([^"]+)"\]/g)].map((m) => ({
  label: m[1],
  href: m[2],
}));

test("nav lists the expected links", () => {
  assert.ok(links.length >= 6, "nav links were not found in Nav.tsx");
});
test("nav links work from /blog pages: no bare #section links", () => {
  for (const { label, href } of links)
    assert.ok(
      !href.startsWith("#"),
      `${label} uses "${href}", which does nothing on /blog and piles up history entries so Back looks stuck`,
    );
});
test("the brand link also returns to the home page from /blog", () => {
  assert.ok(!/href="#top"/.test(source));
});
