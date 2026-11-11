import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
function sourceFiles(directory) {
  return readdirSync(new URL(directory, root), { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`;
    return entry.isDirectory() ? sourceFiles(path) : /\.[tj]sx?$/.test(path) ? [path] : [];
  });
}

test("public source and both prompts do not repeat unsupported historical claims", () => {
  const forbidden = [
    /\b(?:824|703|121)\b/,
    /\b[\d,]+\s+(?:(?:automated|backend|frontend)\s+)?tests?\s+(?:passing|passed)|\b[\d,]+\s+(?:automated|backend|frontend)\s+tests?\b/i,
    /17\s*(?:\/\s*17|of\s*17|(?:internal\s+)?development\s+phases|build phases (?:delivered|shipped))/i,
    /(?:all\s+)?17\s+shipped|completed\s+17/i,
    /full platform,?\s+shipped|already built and tested end to end/i,
    /Seed Round\s*[·-]\s*August\s+2026|is raising a seed round/i,
    /ABYC-certified|MBA,?\s+(?:University|from|graduate)|Cannons Marina/i,
    /pre-revenue|zero paying customers|we have no live customer base|there (?:are no customers|isn't one yet)/i,
    /\$4\.2K|\$230B|\$55\.6B|\$57B|\$50M|6\.3[–-]9B/,
  ];
  for (const path of [...sourceFiles("client/src"), "client/index.html", "server/assistant-prompt.ts", "api/_lib/assistant-prompt.ts"]) {
    for (const pattern of forbidden) {
      assert.doesNotMatch(read(path), pattern, `${fileURLToPath(new URL(path, root))}: ${pattern}`);
    }
  }
});

test("assistant copies stay identical and grounded in the investor release status", () => {
  const prompt = read("server/assistant-prompt.ts");
  assert.equal(prompt, read("api/_lib/assistant-prompt.ts"));
  const investors = read("client/src/pages/investors.tsx");
  for (const text of [prompt, investors]) {
    assert.match(text, /Florida corporation/);
    assert.match(text, /Cory Elliott/);
    assert.match(text, /Marketing-site availability is not SaaS readiness/i);
    assert.match(text, /intended (?:product scope|capabilities)/i);
    assert.match(text, /Customer counts, paying-customer status, and current revenue are not\s+established/);
    assert.match(text, /does not announce an active fundraising round/);
    assert.match(text, /Nothing on (?:this|the investor) page is an offer to sell, or a solicitation of an offer to buy, any security\./);
  }
  assert.doesNotMatch(prompt, /harboriq\.com\/#\/|site uses hash routing|AI-assisted dispatch/);
  assert.match(prompt, /Never invent metrics/);
  assert.match(prompt, /Never infer counsel approval/);
});

test("home and FAQ publish the same availability answer, including FAQ structured data", () => {
  const home = read("client/src/pages/home.tsx");
  const faq = read("client/src/pages/resources/faq.tsx");
  const answer = (text) => text.match(/q: "Is HarborIQ live[^"]*",\s*a: "([^"]+)"/)?.[1];
  assert.ok(answer(home));
  assert.equal(answer(home), answer(faq));
  assert.match(faq, /mainEntity: faqs\.map/);
  assert.match(faq, /acceptedAnswer: \{ "@type": "Answer", text: item\.a \}/);
});

test("investor inquiry, release milestones, and existing portrait remain available", () => {
  const investors = read("client/src/pages/investors.tsx");
  for (const heading of ["Problem and intended customers", "Product scope", "Release status", "Planned business model", "Milestones", "Risks and open questions", "Investor inquiries"]) {
    assert.ok(investors.includes(heading), heading);
  }
  assert.match(investors, /@\/assets\/founder-portrait\.jpg/);
  assert.match(investors, /data-testid="img-investors-founder"/);
  assert.match(investors, /source="investors_page"/);
  assert.match(investors, /mailto:Cory@HarborIQ\.com/);
  assert.match(investors, /businessPlaceholder="Harbor Lane Capital"/);
  assert.match(read("client/src/components/product/preview-frame.tsx"), /sample data/);
});
