import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const json = (path) => JSON.parse(read(path));
const endpoint = "https://beliefstate.ai/mcp";

test("the README and installed research skill display the standalone disclaimer", () => {
  for (const path of ["README.md", "skills/beliefstate-research/SKILL.md"]) {
    assert.match(read(path), /^Not financial advice\.$/m, path);
  }
});

test("stock plugins and Gemini share one account research guide", () => {
  const skill = read("skills/beliefstate-research/SKILL.md");
  const guide = skill.split("# Stock research with BeliefState\n\n")[1];
  assert.ok(guide);
  assert.equal(read("GEMINI.md"), `# BeliefState\n\n${guide}`);
  for (const tool of ["get_companies", "get_company_snapshot", "get_news", "search_news"]) {
    assert.ok(guide.includes(`\`${tool}\``), tool);
  }
  assert.match(guide, /wait for authorization before using allowance or\s+credits/);
  assert.equal(json("gemini-extension.json").mcpServers.beliefstate.httpUrl, endpoint);
});

test("the research guide distinguishes account-only inputs and uses listed tools", () => {
  const { account_tools, wallet_tools } = json("catalog.json");
  for (const path of ["README.md", "skills/beliefstate-research/SKILL.md"]) {
    const guide = read(path).replace(/\s+/g, " ");
    assert.match(guide, /account MCP[^.]*`get_brief`[^.]*`topic`/i, path);
    const example = guide.match(/`(\{"topic":[^}]+\})`/);
    assert.ok(example, path);
    assert.deepEqual(Object.keys(JSON.parse(example[1])), ["topic"], path);
    assert.match(guide, /`get_search_results` with `q`/, path);
    assert.match(guide, /`sample_count` counts publications/, path);
    assert.match(guide, /`included_call_count` counts retained stock windows/, path);
  }
  const skill = read("skills/beliefstate-research/SKILL.md");
  const referenced = [...skill.matchAll(/`(get_\w+|search_news)`/g)].map(([, name]) => name);
  for (const name of referenced) assert.ok(account_tools.includes(name), name);
  for (const name of ["get_credit_marks", "get_credit_markdowns", "get_credit_dispersion", "get_lender_credibility"]) {
    assert.ok(referenced.includes(name), name);
    assert.ok(wallet_tools.includes(name), name);
  }
  assert.ok(!wallet_tools.includes("search_news"));
});

test("Claude and the shared skill preserve risk checks and publication units", () => {
  const { account_tools } = json("catalog.json");
  for (const path of [
    "plugins/beliefstate-research/skills/research-financial-markets/SKILL.md",
    "skills/beliefstate-research/SKILL.md",
  ]) {
    const text = read(path);
    for (const field of [
      "risk_context.checks", "usable_as_current", "checking_source",
      "risk_context.watch_item", "condition_state.invalidations",
      "condition_state.watch_items", "review_method", "issuer_and_author_evidence",
      "earlier_same_author_case", "revision_only=true", "sample_count",
      "included_call_count", "history_state", "get_credit_dispersion",
    ]) assert.ok(text.includes(field), path + " missing " + field);
    assert.match(text, /watch_item` as a question to investigate/, path);
    assert.match(text, /method alone leaves the result unknown/, path);
    assert.match(text, /`get_changes`\s+with the requested ticker/, path);
    for (const [, tool] of text.matchAll(/`(get_\w+|search_news)`/g)) {
      assert.ok(account_tools.includes(tool), tool);
    }
  }
});

test("each marketplace describes the plugin users install", () => {
  for (const client of ["claude", "cursor"]) {
    const [entry] = json(`.${client}-plugin/marketplace.json`).plugins;
    const plugin = json(`${entry.source}/.${client}-plugin/plugin.json`);
    assert.equal(entry.description, plugin.description);
  }
});

test("the portable plugin imports one account connector without fixed headers", () => {
  assert.equal(json("plugin.json").name, "beliefstate");
  assert.deepEqual(json("mcp.json").mcpServers, {
    beliefstate: { type: "streamable-http", url: endpoint },
  });
  assert.match(read("skills/beliefstate-research/SKILL.md"), /^name: beliefstate-research$/m);
});

test("the Cursor marketplace resolves the skill and a user-configured account connection", () => {
  const [entry] = json(".cursor-plugin/marketplace.json").plugins;
  const plugin = json(`${entry.source}/.cursor-plugin/plugin.json`);
  assert.equal(plugin.name, entry.name);
  assert.equal(plugin.version, json(`${entry.source}/.claude-plugin/plugin.json`).version);
  assert.match(read(`${entry.source}/${plugin.skills}/SKILL.md`), /^name: beliefstate-research$/m);
  const { beliefstate } = json(`${entry.source}/${plugin.mcpServers}`).mcpServers;
  assert.deepEqual(json(".mcp.json").mcpServers, { beliefstate });
  assert.equal(beliefstate.url, endpoint);
  assert.equal(beliefstate.headers.Authorization, "Bearer ${BELIEFSTATE_API_KEY}");
  assert.deepEqual(plugin.variables.required, ["BELIEFSTATE_API_KEY"]);
  assert.equal(plugin.variables.properties.BELIEFSTATE_API_KEY.default, undefined);
});
