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
