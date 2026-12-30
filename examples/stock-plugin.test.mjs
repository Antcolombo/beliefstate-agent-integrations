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
  const guide = skill.replace(/^---\n[\s\S]*?\n---\n\n/, "");
  assert.ok(guide.startsWith("# BeliefState\n\n"));
  assert.equal(read("GEMINI.md"), guide);
  const { account_tools } = json("catalog.json");
  assert.equal(account_tools.length, 30);
  assert.equal(new Set(account_tools).size, account_tools.length);
  for (const tool of account_tools) {
    assert.ok(guide.includes(`\`${tool}\``), tool);
  }
  assert.match(guide, /wait for authorization before using allowance or\s+credits/);
  assert.equal(json("gemini-extension.json").mcpServers.beliefstate.httpUrl, endpoint);
});

test("every snapshot guide offers one optional brief only with released coverage and explicit approval", () => {
  const guides = [
    "skills/beliefstate-research/SKILL.md",
    "GEMINI.md",
    "plugins/beliefstate-research/skills/get-started/SKILL.md",
    "plugins/beliefstate-research/skills/research-financial-markets/SKILL.md",
  ];
  const sections = guides.map((path) => {
    const guide = read(path);
    const sections = guide.split("## After a free snapshot\n");
    assert.equal(sections.length, 2, path);
    assert.doesNotMatch(guide, /Stop if that answers the question\./i, path);
    return sections[1].split("\n## ")[0].replace(/\s+/g, " ").trim();
  });
  assert.equal(new Set(sections).size, 1, "all clients must apply the same consent rules");
  const [offer] = sections;
  assert.match(offer, /Answer the question first.*successful free `get_company_snapshot` for one stock/);
  assert.ok(offer.includes("`research_coverage.direct_next_call.offer`"));
  assert.match(offer, /server’s offer once, verbatim.*exchange prefix/);
  assert.ok(offer.includes("Want me to check for a cited investor view on {ticker} and any risks they flagged? This uses one research credit."));
  assert.ok(offer.includes("`research_coverage.direct` to be `released`"));
  assert.match(offer, /no conflicting coverage flags.*available `get_brief`.*same ticker and exchange/);
  assert.ok(offer.includes("`cost.research_requests` equal to 1"));
  const skip = offer.match(/Skip the offer [^.]+/)?.[0];
  for (const reason of [
    "missing", "setup", "connection tests", "batches", "comparisons", "free-only",
    "decline", "coverage miss", "already approved",
  ]) assert.ok(skip?.includes(reason), reason);
  assert.match(offer, /Never repeat the offer in this chat/);
  assert.match(offer, /Wait for explicit approval.*Then call `get_brief` once with `research_coverage\.direct_next_call\.arguments` unchanged/);
  assert.match(offer, /Stop even on an empty result or error. No retries or extra calls/);
});

test("standalone installs recover the account connection before requesting research", () => {
  const guide = read("skills/beliefstate-research/SKILL.md");
  const recovery = guide.split("## Choose the right source")[0].replace(/\s+/g, " ");
  assert.ok(recovery.includes(endpoint));
  assert.match(recovery, /Never ask for keys in chat/);
  assert.match(recovery, /Verify access with free `get_account_status`.*If access still fails.*stop/);
});

test("download links follow the packaged Gemini and portable versions", () => {
  const readme = read("README.md");
  const gemini = json("gemini-extension.json").version;
  const portable = json("plugin.json").version;
  assert.ok(readme.includes(`/releases/tag/${gemini})`));
  assert.ok(readme.includes(`/releases/download/agent-plugin-v${portable}/beliefstate-agent-plugin-${portable}.zip)`));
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

test("the Claude directory bundle keeps its install identity and BeliefState branding", () => {
  const path = "plugins/beliefstate-research";
  const plugin = json(`${path}/.claude-plugin/plugin.json`);
  assert.equal(plugin.name, "beliefstate-research");
  assert.equal(plugin.displayName, "BeliefState");
  assert.equal(plugin.author.name, "BeliefState LLC");
  assert.equal(plugin.description, "Analyst research with sources");
  assert.ok(plugin.keywords.includes("analyst research"));
  assert.deepEqual(json(`${path}/.mcp.json`).mcpServers, {
    beliefstate: { type: "http", url: endpoint },
  });
  const icon = readFileSync(new URL(`${path}/${plugin.icon}`, root));
  assert.deepEqual(icon, readFileSync(new URL("skills/assets/icon.png", root)));
  const readme = read(`${path}/README.md`);
  assert.ok(readme.startsWith(`# ${plugin.displayName}\n`));
  assert.ok(readme.includes("BeliefState first recorded both posts on September 4."));
  assert.ok(readme.includes("Investor research requires your permission to use a credit."));
  assert.match(readme, /^Not financial advice\.$/m);
  assert.deepEqual([...readme.matchAll(/^- “(.+)”$/gm)].map(([, prompt]) => prompt), [
    "Use one credit to find analyst research on NVIDIA. Cite the author, date, risks and any stated price target.",
    "Use one credit to find a stock tied to AI spending. Who’s bullish, what could go wrong, and where’s the source?",
    "What does this ETF hold, and where is its exposure concentrated? Cite the holdings date.",
  ]);
});

test("each marketplace describes the plugin users install", () => {
  for (const client of ["claude", "cursor"]) {
    const { owner, metadata, plugins: [entry] } = json(`.${client}-plugin/marketplace.json`);
    const plugin = json(`${entry.source}/.${client}-plugin/plugin.json`);
    assert.equal(entry.name, plugin.name);
    assert.equal(owner.name, plugin.author.name);
    assert.equal(metadata.description, plugin.description);
    assert.equal(entry.description, plugin.description);
  }
});

test("client manifests, icons and overviews match the BeliefState listing", () => {
  const portable = json("plugin.json");
  const ui = portable.extensions["com.openai"].interface;
  const directory = json("plugins/beliefstate-research/.claude-plugin/plugin.json");
  const claude = json("skills/.claude-plugin/plugin.json");
  const cursor = json("skills/.cursor-plugin/plugin.json");
  const copilot = json("skills/.plugin/plugin.json");
  const agy = json(".antigravity-plugin/plugin.json");
  const gemini = json("gemini-extension.json");
  assert.equal(gemini.name, "beliefstate-agent-integrations");
  assert.equal(gemini.description, ui.shortDescription);
  for (const plugin of [portable, claude, cursor, copilot, agy]) {
    assert.equal(plugin.name, "beliefstate");
    assert.equal(plugin.author.name, ui.developerName);
    assert.equal(plugin.description, ui.shortDescription);
    assert.deepEqual(plugin.keywords, directory.keywords);
  }
  for (const plugin of [directory, claude, cursor, agy]) {
    assert.equal(plugin.displayName, ui.displayName);
  }
  assert.equal(ui.shortDescription, directory.description);
  assert.equal(ui.developerName, directory.author.name);
  assert.equal(cursor.publisher, ui.developerName);
  const registry = json("server.json");
  const { info } = json("postman/beliefstate.postman_collection.json");
  assert.equal(registry.description, ui.shortDescription);
  assert.equal(registry.title, ui.displayName);
  assert.equal(info.name, ui.displayName);
  assert.ok(info.description.includes(registry.icons[0].src));
  assert.ok(info.description.includes(ui.longDescription));
  for (const prompt of ui.defaultPrompt) assert.ok(info.description.includes(prompt));
  const icon = readFileSync(new URL("skills/assets/icon.png", root));
  for (const image of [
    ui.logo, ui.logoDark, ui.composerIcon, ui.composerIconDark,
    agy.logo, `skills/${claude.icon}`, `skills/${cursor.logo}`,
  ]) assert.deepEqual(readFileSync(new URL(image, root)), icon, image);
  assert.deepEqual(agy.suggestedPrompts, ui.defaultPrompt);
  assert.equal(ui.defaultPrompt.length, 3);
  for (const path of ["README.md", "GEMINI.md", "plugins/beliefstate-research/README.md"]) {
    const text = read(path);
    assert.ok(text.startsWith(`# ${ui.displayName}\n`), path);
    assert.ok(text.includes(ui.longDescription), path);
    for (const prompt of ui.defaultPrompt) assert.ok(text.includes(prompt), path);
  }
});

test("direct installs retain their separate account credential sources", () => {
  const claude = json("skills/.claude-plugin/plugin.json");
  const copilot = json("skills/.plugin/plugin.json");
  assert.equal(claude.userConfig.api_key.sensitive, true);
  assert.equal(claude.userConfig.api_key.required, true);
  const authorization = "Bearer ${BELIEFSTATE_API_KEY}";
  const client = "X-BeliefState-Client";
  assert.deepEqual(claude.mcpServers, {
    beliefstate: {
      type: "http", url: endpoint, headers: { Authorization: "Bearer ${user_config.api_key}" },
    },
  });
  assert.deepEqual(copilot.mcpServers, {
    beliefstate: {
      type: "http", url: endpoint,
      headers: { Authorization: authorization, [client]: "GitHub Copilot CLI" },
    },
  });
  const example = read("README.md").split("## VS Code / GitHub Copilot\n")[1].split("```json\n")[1].split("```")[0];
  assert.deepEqual(JSON.parse(example).mcpServers, {
    beliefstate: {
      type: "http", url: endpoint,
      headers: { Authorization: authorization, [client]: "GitHub Copilot" },
    },
  });
  const { beliefstate } = json("mcp_config.json").mcpServers;
  assert.equal(beliefstate.serverUrl, endpoint);
  assert.deepEqual(beliefstate.headers, { Authorization: authorization, [client]: "Antigravity" });
  assert.deepEqual(json("gemini-extension.json").mcpServers, {
    beliefstate: { httpUrl: endpoint, headers: { [client]: "Gemini CLI" } },
  });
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
  assert.deepEqual(beliefstate.headers, { Authorization: "Bearer ${BELIEFSTATE_API_KEY}" });
  assert.deepEqual(plugin.variables.required, ["BELIEFSTATE_API_KEY"]);
  assert.equal(plugin.variables.properties.BELIEFSTATE_API_KEY.default, undefined);
});
