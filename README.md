# BeliefState

<img src="assets/icon.png" width="80" height="80" alt="BeliefState" />

**Analyst research with sources**

Compare published analyst research and investor views with sources.

See who published a stock thesis, when it appeared and what changed. Check the reasoning behind a price target, the catalysts an author expects and the risks that could change their view. Coverage varies by company and source. Access to full broker reports depends on the publisher.

For example, Nicholas Mugalli’s September 1, 2026 Broadcom preview gave no price target. His September 3 follow-up introduced a $600 target. BeliefState first recorded both posts on September 4. The saved records show no deadline for the target.

Find stock ideas by theme, compare companies or check an ETF’s holdings. Review earnings, filings, guidance and financial results. Look up returns against SPY, insider trades, institutional holdings, options activity and short interest. Keep private portfolio details out of research requests.

A BeliefState account is required. You can check company snapshots and SEC filing links. Investor research requires your permission to use a credit. BeliefState does not place trades.

Not financial advice.

## Try these questions

- “Use one credit to find analyst research on NVIDIA. Cite the author, date, risks and any stated price target.”
- “Use one credit to find a stock tied to AI spending. Who’s bullish, what could go wrong, and where’s the source?”
- “What does this ETF hold, and where is its exposure concentrated? Cite the holdings date.”

[![M8ven Score](https://m8ven.ai/badge/mcp/antcolombo-beliefstate-agent-integrations-14yb24?v=22eba6ff15b9deea5fc43a06130a3c8d)](https://m8ven.ai/mcp/antcolombo-beliefstate-agent-integrations-14yb24?s=readme)

## How do I get sourced analyst research into ChatGPT?

[Open BeliefState in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6aac2e7529fc819188f331a42e6d0a91), sign in to BeliefState and ask about a stock. You can also [connect Claude](https://beliefstate.ai/connect?ai=claude) or [set up Cursor](https://docs.beliefstate.ai/guides/mcp-server#cursor). The account MCP server is `https://beliefstate.ai/mcp`.

> What changed in the published research on Broadcom (AVGO)? Show the author, publication date, price target, risks and catalysts for each view. Link the sources and flag missing details. Check coverage for free and ask before using my allowance or credits.

BeliefState returns attributed investor theses and evidence for covered stocks. An individual author’s target can differ from analyst consensus. For full broker reports, use a provider that licenses them to you. Some linked articles require a subscription.

### Check a price target change for free

In these [saved Broadcom records](https://beliefstate.ai/broadcom-revision-sample.json), Nicholas Mugalli introduced a target after earnings.

| Published (UTC) | Author’s view | First observed by BeliefState |
| --- | --- | --- |
| September 1, 2026 | Bullish. No price target stated. | September 4, 2026 |
| September 3, 2026 | Stronger bullish view with a $600 target. | September 4, 2026 |

The deadline and numerical confidence are unknown. Both original links returned “Page not found” on December 16, 2026. Cite the [saved observations](https://docs.beliefstate.ai/introduction#see-a-broadcom-thesis-change) and keep the publication dates separate from when BeliefState saw them. For a second example, [compare NVIDIA target revisions and the reasons behind them](https://beliefstate.ai/guides/nvda-price-target).

### Which MCP tools provide dated investor theses?

1. Check coverage with `get_tickers` for free. The account tools `get_company_snapshot` and `get_news` provide a free company snapshot and SEC filing links.
2. With research access, use [`get_brief`](https://docs.beliefstate.ai/tools/get-brief) for the main views or [`get_cases`](https://docs.beliefstate.ai/tools/get-cases) for dated records by author or time period.
3. Open a returned `belief_id` with [`get_case`](https://docs.beliefstate.ai/tools/get-case) to inspect sources, risks and catalysts. Use [`get_changes`](https://docs.beliefstate.ai/tools/get-changes) with the ticker, `domain=author_view` and `revision_only=true` for author revisions.

Choose the account or wallet connection below and check the cost before calling paid tools.

## Connection, authentication and pricing

Both research endpoints use **Streamable HTTP**. No local server or BeliefState SDK is required.

| Connection  | Remote endpoint                          | Authentication and billing                                                                                                                     |
| ----------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Account MCP | `https://beliefstate.ai/mcp`             | OAuth for admitted clients, or `Authorization: Bearer` with your BeliefState API key. Research uses your account allowance or prepaid credits. |
| Wallet MCP  | `https://beliefstate.ai/v1/research/mcp` | An x402-capable client pays in USDC on Base (`eip155:8453`). No BeliefState account, API key or subscription is required.                      |

Eligible new personal accounts receive five standard research credits. Check your balance for free with `get_account_status`. Connecting another client or creating a key adds no credits.

Account pay-as-you-go access is **$20 for 1,000 standard research requests** ($0.02 per billable request with nonexpiring prepaid credit). One AI question can make several requests. Check [current account pricing](https://beliefstate.ai/pricing) for subscription allowances and grants.

<!-- BEGIN CATALOG PRICING -->
Wallet pricing is separate: **22 data tools cost 0.02 USDC each**, `get_comparison` costs **0.50 USDC**, and `get_search_results` costs **1.50 USDC** per call. Inspect the [live catalog and exact quotes](https://beliefstate.ai/v1/research) before authorizing payment. Account research uses the separate account prices above.

`get_companies`, `get_news`, `get_tickers` are free on both endpoints. Free account-only tools include `get_account_status`, `get_company_snapshot`, `search_news`. Account tracking uses `get_tickers(tracked_only=true)`. `get_news` returns SEC filing metadata. Set `include_earnings: true` to include issuer-announced schedules when supported by SEC evidence. Use `search_news` on the account endpoint for company and policy news when available. Browser OAuth availability depends on the client's admission; check [Connect AI](https://beliefstate.ai/connect?ai=other) before paying.
<!-- END CATALOG PRICING -->

## Find stock ideas

[Compare three past stock ideas](https://beliefstate.ai/guides/ai-investing#first-research) with company reports for free. For new research, agree on a budget before the first call.

- **One bullish idea.** On account MCP, check whether `get_brief` lists `topic`. If so, pass only `{"topic":"cybersecurity"}` to look for a cited bullish case published in the past 30 days. One qualifying case uses one request. An empty result costs nothing. Stop after that call if you approved only one request. REST and wallet briefs do not accept `topic`.
- **A broader search.** Ask “What stock ideas are tied to AI spending?” Use `get_search_results` with `q` set to `AI spending`. Use this tool for bearish or historical searches too. Check the wallet price before signing.
- **[This week’s ideas](https://beliefstate.ai/guides/ai-investing#weekly-stock-ideas).** Use `get_changes` with `corpus=released`, `domain=author_view` and `event_kind=case_recorded`. Set `changed_since` to Monday at 00:00 UTC. For ideas published this week, also set `published_from` to that time when supported. Always check publication dates because older views can enter the journal this week.

## Ask stock questions in your AI

Ask “Is NVIDIA overvalued?” or “Why did AMD move?” Try “How did Amazon’s margins change last quarter?” and follow up with “What could put those margins at risk?” Your AI chooses when to call the tools. Check its activity for `get_company_snapshot` or `get_news`.

### ChatGPT

Once connected, ChatGPT chooses tools for each question.

To give it a standing preference on web or desktop, open **Settings → Personalization → Custom instructions → ChatGPT**. Enable custom instructions if prompted, add the following to your existing instructions, and save. [OpenAI’s custom instructions guide](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

> When I ask about a stock by name or ticker, including follow-ups and comparisons, use BeliefState’s free company snapshot or SEC filings when relevant. Honor any source I explicitly request. Ask me before using paid research.

Try “What do Netflix’s latest filings say about margins?” in a new chat. Look for a completed BeliefState tool call in the activity. A link to an SEC filing alone doesn’t identify which tool found it.

### Claude Code

For a new connection, the GitHub plugin includes the hosted research tools and the stock research skill.

1. [Create a BeliefState API key](https://beliefstate.ai/account?view=overview#api-keys).
2. Run this command in Claude Code 2.1.275 or later.

   ```text
   /plugin install beliefstate --marketplace Antcolombo/beliefstate-agent-integrations
   ```

3. Enter the key in the plugin’s masked configuration field. Keep it out of chat.

### GitHub Copilot CLI

For a new connection, install the stock research skill and hosted MCP server together.

1. [Create a BeliefState API key](https://beliefstate.ai/account?view=overview#api-keys) and make it available as `BELIEFSTATE_API_KEY` in Copilot’s environment through your secret manager.
2. Add the BeliefState marketplace and install the plugin.

   ```bash
   copilot plugin marketplace add Antcolombo/beliefstate-agent-integrations
   copilot plugin install beliefstate@beliefstate
   ```

3. Run `copilot mcp get beliefstate` to check that the plugin points to `https://beliefstate.ai/mcp`. Start a new session and ask “What do the latest Netflix filings show?” Check the tool activity for a successful `get_news` call.

### Codex and other clients that support skills

If your client already has the BeliefState tools, skip to step 2. This also works for an existing Claude Code connection.

1. [Connect the account MCP server](https://docs.beliefstate.ai/guides/mcp-server#configure-a-coding-client-with-an-api-key) and check that your client lists `get_company_snapshot`.
2. In your project directory, install the research skill and select your client.

   ```bash
   npx skills add Antcolombo/beliefstate-agent-integrations --skill beliefstate-research
   ```

3. Start a fresh chat and ask about a stock by name or ticker.

### OpenClaw and Hermes

Connect the [BeliefState account server](https://docs.beliefstate.ai/guides/mcp-server) in your client. If your client loads Agent Skills, add the [research guide](skills/beliefstate-research/SKILL.md). OpenClaw users can also [install it from ClawHub](https://clawhub.ai/antcolombo/skills/beliefstate-research). Ask for the latest SEC filing links for a company to check the connection for free.

### Google Antigravity

Install the stock research skill and account MCP server from GitHub in Antigravity CLI.

1. Run `agy plugin install https://github.com/Antcolombo/beliefstate-agent-integrations`.
2. Open `/plugin`, enable BeliefState, and enter your BeliefState API key in the configuration dialog. The dialog links to your account’s key settings.
3. Ask “What do the latest Netflix filings show?” and check the tool activity for `get_news`.

Google moved individual Gemini CLI users to Antigravity. Its announcement lists the Gemini Code Assist licenses that retain Gemini CLI access. [Google’s transition notice](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)

### Gemini CLI

If your organization has an eligible Gemini CLI license, run `gemini extensions install https://github.com/Antcolombo/beliefstate-agent-integrations`. Run `gemini extensions list` and check for the enabled extension, the `beliefstate` server and the `beliefstate-research` skill. The [1.2.7 release](https://github.com/Antcolombo/beliefstate-agent-integrations/releases/tag/1.2.7) includes the research guide and connector settings. Account authentication and a completed stock call still need verification in your tenant.

### Muse by Meta

Connect the free SEC filings tool to your personal Muse account. This setup works without a BeliefState account, API key, or wallet.

1. Open a Muse chat and send “Create a personal connector named BeliefState for SEC filings. Use Streamable HTTP MCP at `https://beliefstate.ai/v1/research/mcp` with no authentication. Enable only `get_news`. Use the ticker when I ask about a company’s filings or announced earnings dates.”
2. Allow Muse to contact `beliefstate.ai` when it asks. To check the connection, ask “Use BeliefState to find a recent Netflix SEC filing.” Look in the activity for a completed `get_news` call for `NFLX` and open the returned SEC link.
3. Start a fresh chat and ask a stock question in your own words. Muse chooses which tools to use on each question.

### Perplexity Computer

In **Plugins → Add custom → Import plugin from GitHub**, paste [this repository](https://github.com/Antcolombo/beliefstate-agent-integrations). Check that the import lists the `beliefstate-research` skill and the `beliefstate` connector. Connect the server with your BeliefState account. If your workspace requires a separate connector, add `https://beliefstate.ai/mcp` under **Add custom → Add MCP connector → Remote**, choose **API Key** under **Advanced**, and enter your BeliefState key there. Ask about a stock and check for a completed `get_company_snapshot` call. [Perplexity’s plugin import guide](https://www.perplexity.ai/help-center/en/articles/2026100802-create-or-upload-a-custom-plugin)

To upload a file instead, download the [stock research plugin ZIP](https://github.com/Antcolombo/beliefstate-agent-integrations/releases/download/agent-plugin-v1.0.6/beliefstate-agent-plugin-1.0.6.zip) and choose **Add custom → Upload plugin or skill**. It contains one skill and one connector. You still need to connect your account.

### Cursor and Grok Build

In **Customize → From GitHub Repository**, enter [this repository](https://github.com/Antcolombo/beliefstate-agent-integrations) and install **beliefstate**. Under **Plugins → Configure**, enter your [BeliefState API key](https://beliefstate.ai/account?view=overview#api-keys). Start a new chat and ask “What do the latest Netflix filings show?” Check for a completed `get_news` call. [Install from a repository](https://docs.grok.com/build/agents-window/skills#installing-skills-from-a-repository)

For the Grok Build terminal, supply your BeliefState account key as `BELIEFSTATE_API_KEY` through your secret manager and run `grok plugin install Antcolombo/beliefstate-agent-integrations`. Verify that `grok inspect --json` shows both the `beliefstate-research` skill and the `beliefstate` HTTP server at `https://beliefstate.ai/mcp`.

[VS Code / GitHub Copilot](#vs-code--github-copilot) · [Tools](#mcp-tools) · [Wallet starter](#run-a-wallet-funded-thesis-audit) · [Research workflow](#run-a-company-research-update) · [Other integrations](#other-integrations) · [Support](#support) · [License](#license)

## VS Code / GitHub Copilot

Use a current VS Code installation with AI features enabled and a Copilot agent session. This uses the current portable Copilot configuration format and a BeliefState API key; no local MCP runtime is needed.

1. Sign in to [BeliefState account setup](https://beliefstate.ai/account/setup) and obtain a developer API key for the account you want to use.
2. Make the key available as `BELIEFSTATE_API_KEY` in the environment of the host running the agent, using your private secret manager. For a remote workspace or container, provide it there. Start VS Code from that environment; setting it in an unrelated terminal after VS Code starts is insufficient.
3. Merge this configuration into your personal `~/.copilot/mcp-config.json` (or `mcp-config.json` inside `COPILOT_HOME` when set). Keep any existing server entries.

```json
{
  "mcpServers": {
    "beliefstate": {
      "type": "http",
      "url": "https://beliefstate.ai/mcp",
      "headers": {
        "Authorization": "Bearer ${BELIEFSTATE_API_KEY}",
        "X-BeliefState-Client": "GitHub Copilot"
      }
    }
  }
}
```

4. Start a new Copilot agent session. Open **Chat: Open Customizations > MCP Servers** to check `beliefstate`, and review any server-trust prompt. Enable its tools through **Chat: Open Customizations > Tools** if needed.
5. Ask **“Which companies does BeliefState cover?”** Expand the tool result and confirm BeliefState's free `get_tickers` returned coverage. Then ask a normal research question, such as **“What's the investment case for Nebius?”**, when you want to use research credits.

The free coverage call verifies discovery and authentication. A cited research answer additionally verifies research access and available allowance. A saved configuration or a plausible answer alone does not prove that a tool ran.

These steps follow the current [VS Code setup guide](https://code.visualstudio.com/docs/agent-customization/mcp-servers) and [MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration). The older VS Code `servers`/`${input:...}` format is different: interactive inputs are not forwarded to Copilot harness sessions. Never put a literal key in shared configuration, source control or chat. On November 8, 2026, a standard MCP client authenticated with a Bearer key, verified all 25 live schemas and completed the free `get_account_status` call. The native editor lifecycle has not been separately tested.

## MCP tools

For dated analyst research, start with `get_brief` or `get_cases`. The free account tool `get_company_snapshot` shows available financial data, primary disclosures and coverage. Show the cost before opening a related case. Use a live market data source for live quotes.

For companies with multiple listings, use `get_companies` and confirm the exchange. Pass the returned selector, such as `XHKG:9988`, to `get_company_snapshot`. Check the currency, price date and research coverage for that listing. An external reading link alone does not establish investor coverage.

<!-- BEGIN TOOL CATALOG -->
The account endpoint exposes **30 tools**. Wallet MCP exposes **27 tools**: 24 paid research tools and 3 free discovery tools. Call `tools/list` on the connected MCP endpoint for its current names, descriptions and schemas. The [wallet HTTP catalog](https://beliefstate.ai/v1/research) shows the current purchase contracts and prices.

The prepared A2A package defines 28 capabilities. Public A2A discovery requires separate OAuth and release admission; the hosted card currently returns 404.

The account transport can advertise research context, model and conversation fields for analytics. Clients that send `DNT: 1` or `Sec-GPC: 1` receive the base schemas in this catalog. Keep personal details and credentials out of context.

| Tool | What it does | Access |
| --- | --- | --- |
| `get_account_status` | Check how many standard research pages the connected account has left, including signup or purchased credits and subscription allowance. | Free; account only |
| `get_brief` | Retrieves cited investor views, risks, catalysts and market context for a company, ETF or research subject. | 0.02 USDC (wallet); account billing |
| `get_case` | Retrieves one complete investment case by returned belief_id: investor, reasoning, evidence, risks, catalysts, conditions, revisions, outcomes, provenance and coverage gaps. | 0.02 USDC (wallet); account billing |
| `get_cases` | Retrieves dated investment cases for one company or research subject, with optional investor, direction and time filters. | 0.02 USDC (wallet); account billing |
| `get_catalysts` | Retrieves evidence-linked catalysts for one company, research subject, investment case or the explicitly selected released corpus. | 0.02 USDC (wallet); account billing |
| `get_changes` | Retrieves the ordered research change journal for a company, subject, case or explicitly selected released corpus. | 0.02 USDC (wallet); account billing |
| `get_companies` | Find SEC-registered U.S. companies and selected verified international listings by symbol or name. | Free |
| `get_company_facts` | Returns retained financial facts, company references, segment metrics, operating KPIs, management guidance and site milestones for one ticker. | 0.02 USDC (wallet); account billing |
| `get_company_snapshot` | Use this when researching a stock, comparing investments or checking earnings, margins, risks or valuation. | Free; account only |
| `get_comparison` | Retrieves a cited engine comparison of two distinct investment cases using their returned belief_id and compare_to_belief_id. | 0.50 USDC (wallet); account billing |
| `get_context_assessment` | Retrieves a dated engine context assessment by its returned assessment identifier, including permitted supporting evidence and coverage limitations. | 0.02 USDC (wallet); account billing |
| `get_credit_dispersion` | Ranks verified private borrowers by the gap between BDCs’ fair-value-to-cost ratios. | 0.02 USDC (wallet); account billing |
| `get_credit_markdowns` | Ranks public and non-traded BDC holdings by largest dollar markdown, lowest fair-value-to-cost ratio, largest quarter-over-quarter markdown, or highest PIK exposure. | 0.02 USDC (wallet); account billing |
| `get_credit_marks` | Retrieves quarterly marks from public and non-traded BDCs' SEC Form 10-Q/10-K Schedules of Investments by borrower or lender over up to 16 quarters. | 0.02 USDC (wallet); account billing |
| `get_economic_calendar` | Retrieves retained US economic events in one ticker research scope. | 0.02 USDC (wallet); account billing |
| `get_insider_trades` | Retrieves source-reported insider transactions for one ticker. | 0.02 USDC (wallet); account billing |
| `get_institutional_holdings` | Retrieves reported institutional holdings for one ticker across supported retained 13F history. | 0.02 USDC (wallet); account billing |
| `get_investor_outcomes` | Retrieves an investor's stored publication-based outcomes for one company, research subject, investment case or the explicitly selected released corpus. | 0.02 USDC (wallet); account billing |
| `get_lender_credibility` | Compares public and non-traded BDCs' valuations for shared borrowers with peer medians. | 0.02 USDC (wallet); account billing |
| `get_macro_context` | Retrieves retained government macroeconomic observations in one ticker research scope. | 0.02 USDC (wallet); account billing |
| `get_market_returns` | Retrieves supported split-adjusted close-price returns for one ticker versus SPY. | 0.02 USDC (wallet); account billing |
| `get_news` | Look up recent SEC filings for one stock ticker (10-K, 10-Q, 8-K, 20-F, 6-K and amendments). | Free |
| `get_options_activity` | Retrieves retained options bars, flow aggregates and open interest for one ticker. | 0.02 USDC (wallet); account billing |
| `get_risks` | Retrieves evidence-linked risks for one company, research subject, investment case or the explicitly selected released corpus. | 0.02 USDC (wallet); account billing |
| `get_search_results` | Retrieves ranked published investment cases matching thesis, investment theme or trade setup, with an optional company or subject filter. | 1.50 USDC (wallet); account billing |
| `get_short_activity` | Retrieves retained short-interest and short-volume history for one ticker. | 0.02 USDC (wallet); account billing |
| `get_subjects` | Retrieves matching released research subjects by name or kind, including companies, industries and investment themes. | 0.02 USDC (wallet); account billing |
| `get_tickers` | Retrieves the unfiltered directory of companies with direct research coverage and available record counts. | Free |
| `get_visual` | Retrieves saved research charts and tables for one investment case or context assessment. | 0.02 USDC (wallet); account billing |
| `search_news` | Search current news by verified ticker, public policy topic, or both. | Free; account only |

`get_visual` lists visuals or opens one returned identifier. `get_case` includes optional relationship paths and hypothetical scenarios. `get_brief` accepts an explicit market-refresh selector. Segment, KPI and guidance coverage is bounded to admitted disclosures; absent history stays explicit.
<!-- END TOOL CATALOG -->

Use source dates, citations and coverage warnings from the returned records. Missing coverage remains unknown.

For [investor outcomes](https://docs.beliefstate.ai/tools/get-investor-outcomes), pass a returned `person_id` and one scope such as `ticker`. Within each cohort, `sample_count` counts publications and `included_call_count` counts retained stock windows. A publication covering three eligible stocks carries the same weight as one covering a single stock. Report losses, pending outcomes and history gaps. These hypothetical returns do not verify brokerage activity.

For [private credit spreads](https://docs.beliefstate.ai/tools/get-credit-dispersion), compare verified private borrowers using each lender’s reported USD cost and fair value for the same period. Lenders may hold different loans. Check the instruments and cite the SEC filings. Form N-PORT principal cannot establish amortized cost.

## Run a wallet-funded thesis audit

Use Node.js 22 or later on macOS or Linux. This example buys cited company research
over HTTP using x402. It returns the research, source dates, coverage gaps and
matching payment receipts for your own assessment. It does not execute trades or
call a model. The default is one overview at **0.02 USDC**; optional case opens
cost another 0.02 each. An overview already includes selected cases, so open more
detail only when you need it.

1. Clone this repository, enter it, and install the pinned dependencies:

   ```sh
   git clone https://github.com/Antcolombo/beliefstate-agent-integrations.git
   cd beliefstate-agent-integrations
   npm ci --ignore-scripts
   npm test
   ```

2. Plan your requested company and spending cap without making network calls:

   ```sh
   node examples/wallet-thesis-audit.mjs --ticker NBIS --max-usdc 0.02
   ```

3. Check the live unsigned quote. This command cannot sign or pay:

   ```sh
   node examples/wallet-thesis-audit.mjs --ticker NBIS --max-usdc 0.02 --quote
   ```

4. Provide `PAYMENT_WALLET_PRIVATE_KEY` from your secret manager for a dedicated
   programmatic buyer wallet with native USDC on Base. Never export a recovery
   phrase or put keys in chat, source control, command arguments or shared logs.
   The buyer wallet is separate from BeliefState's receiving wallet.

5. Execute the approved purchase with a private state file:

   ```sh
   node examples/wallet-thesis-audit.mjs --ticker NBIS --max-usdc 0.02 \
     --execute --state .private/nbis-wallet-audit.json
   ```

Execution checks free released coverage first and validates the quote's exact
resource, receiving wallet, native USDC token, Base chain and price before signing.
The full authorization is flushed to private state before dispatch. The state
directory must be mode 700; its files must be mode 600. Keep the state private,
including in backups. Research output and receipts also belong in your private
workspace; payment signatures and keys are never printed.

To request detail for up to two case IDs returned by the overview, plan a separate
workflow with `--max-cases 2 --max-usdc 0.06` and a new state filename, then execute
those same arguments. Choose this before starting; an existing state's ticker,
cutoff, case limit and cap cannot change. The script reserves every signed
purchase against the total cap, including unresolved attempts. It never uses
illustrative discovery IDs or automatically buys model search/comparison.
The cap covers service payments only; wallet funding, bridges and network fees
are separate. Current quotes remain authoritative; changed terms stop execution.

Use `--as-of 2026-10-27T12:00:00.000Z` for a requested historical UTC cutoff.
Otherwise execution fixes its start time as the cutoff and retains it for every
case and retry. Dates, source qualifications, omissions and unknowns remain in
the returned research. No result is a claim of complete coverage or performance.

If a request is pending, interrupted or fails receipt validation, **keep the same
state and rerun the same command**. Recovery preserves the saved exact method, URL, body and payment authorization.
It never creates a second payment authorization. A saved private recovery proof
can be reused while valid; an HTTP401 challenge requires the original paying
wallet to sign a fresh response-recovery message. Keep the same private state.
Expired payment authorization closes the successful replay window. Honor the saved
`retry_after`/`retry_at`; the script prevents an early replay. Any unresolved
purchase stops subsequent purchases, including on HTTP 402, 410 or 429. HTTP 410
alone does not prove a refund; inspect the private response and resolve the
purchase with support before authorizing another one. Do not delete or replace
uncertain payment state. A completed run returns its saved output without network
calls. Exit status 1 means the run stopped or reached its cap; inspect its status.

An exclusive `.lock` prevents concurrent use of one state. After a hard process
termination, confirm that no process still owns that exact state before removing
only its `.lock`; preserve the payment state. Add `--test` for owner QA and retain
it on every retry so those requests remain excluded from customer analytics.

New states use canonical tool names; saved version1 requests retain their exact
legacy paths, arguments and purchase identities.

Dependencies are pinned to `@x402/core@2.28.0`, `@x402/evm@2.28.0` and
`viem@2.57.10`. Offline tests use real SDK signatures with a public fixture key
and a fake HTTP server function; they do not submit live payments. This starter
does not add wallet signing to an MCP host; use an x402-capable host for wallet MCP.

## Run a company research update

Requires Node.js 22 or later. No dependency installation is needed.

Get the examples and enter their directory:

```sh
git clone https://github.com/Antcolombo/beliefstate-agent-integrations.git
cd beliefstate-agent-integrations
```

Inspect a dated public research example without credentials or network calls:

```sh
npm run demo
```

The dated sample summarizes a verified October 27, 2026 NBIS run: one current
case with a source link, seven journal events, and an intentional stop at the
two-read ceiling. The pending continuation remains separate from a completed
polling checkpoint. Coverage, omitted cases, unassessed fields and event domains
remain explicit. The sample omits account identity, credentials and opaque tokens;
it is a compact result summary, not a complete API response or current advice.

Plan the live workflow without making any requests:

```sh
node examples/research-changes.mjs --ticker NBIS --since 2026-10-20T00:00:00Z
```

Use the company and cutoff from your research question. The live workflow checks
free released coverage, reads a compact current snapshot with up to three cases,
then requests the ordered journal of research changes observed since that cutoff.
The output retains attributed evidence, source links, event domains, clocks,
quality gaps, history coverage, omissions and warnings. A journal event may be
an engine assessment, distribution change or calculated outcome; inspect its
domain before describing it as an author's revision.

For live account access, load your existing `BELIEFSTATE_API_KEY` from your secret
store. Creating a key or connecting OAuth does not add research credit. Check
[current account pricing](https://beliefstate.ai/pricing) and available allowance
before executing:

```sh
mkdir -m 700 .private
node examples/research-changes.mjs --ticker NBIS --since 2026-10-20T00:00:00Z \
  --execute --max-reads 2 --state .private/nbis-first.json > .private/nbis-first-output.json
```

Create `.private` with `mkdir -m 700 .private` before redirecting output into it.
The script also creates private state directories when no output redirection is
used. Keep returned research, state and checkpoints private. The key is neither
saved nor printed. Use `--test` for owner diagnostics; ordinary customer usage
should omit it.

`--max-reads` caps total account research dispatches in that state file, including
an uncertain dispatch. At the standard prepaid rate, two successful reads use
$0.04 of credit. Plan allowances and grants have their own terms. This script
uses account REST. See the [MCP connection guide](https://docs.beliefstate.ai/guides/mcp-server)
for wallet access and prices.

If the journal has another page, the script saves the continuation and stops at
the read ceiling. Resume the identical command with the same state file and a
larger explicit ceiling, up to 20. Completed results are reused locally. The
bounded current snapshot is not automatically paginated; its continuation and
omission fields remain in the result.

After a completed journal window, start a later poll with a new state file:

```sh
node examples/research-changes.mjs --ticker NBIS --previous-state .private/nbis-first.json \
  --execute --max-reads 2 --state .private/nbis-next.json
```

The old checkpoint stays unchanged until the new window is fully drained.
`resync_required`, `projection_catching_up` and `history_uninitialized` need
attention; they are not “no changes.” The example never creates a new request to
recover an uncertain dispatch: account request IDs prevent another debit but
completed response bodies are not retained for replay. Retain the state and ask
support to reconcile its request ID before another attempt. A `.lock` file after
a crash requires confirming the old process has stopped before removing it.

Run the offline safety checks with `npm test`.

## Other integrations

| Resource                                                                           | Purpose                                                                                                   |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [MCP setup and usage documentation](https://docs.beliefstate.ai/guides/mcp-server) | Account OAuth/API-key and wallet connection guidance.                                                     |
| [Published Claude connector](https://claude.ai/directory/beliefstate)              | Connect through Claude's supported directory path.                                                        |
| [ClawHub connection package](skills/beliefstate-research/SKILL.md)                 | Stock research triggers and instructions for the hosted account tools.                                                        |
| [Postman collection](postman/beliefstate.postman_collection.json)                  | Free discovery and typed tool contracts.                                                                  |
| [Gemini CLI extension](#gemini-cli)                                                | Install the stock research skill and hosted account connector for eligible Gemini CLI licenses.           |
| [OpenAPI contract](https://beliefstate.ai/openapi.json)                            | Current REST schemas.                                                                                     |

The ClawHub skill routes stock questions through an existing account connection. Configure hosted access separately. The Postman collection contains no credentials or payment signer.

Explore free coverage and schemas without an account or wallet:

```sh
curl --fail-with-body https://beliefstate.ai/v1/research
curl --fail-with-body 'https://beliefstate.ai/v1/tickers?q=NBIS'
curl --fail-with-body https://beliefstate.ai/v1/research/get_case
```

DevShelf lists the [BeliefState Company Coverage API](https://beliefstate.ai/v1/tickers).

[![Featured on DevShelf](https://img.shields.io/badge/Featured%20on-DevShelf-7928CA?style=for-the-badge&logo=googlechrome&logoColor=white)](https://devshelf.ritualdev.in/tools/beliefstate-company-coverage-api.html)

## Maintain the catalog

Export the release catalog from the main product's `beliefstate:openai-package-build` command, then run `npm run sync:catalog -- /path/to/release.catalog.json`. This updates the current tool table, prices, Postman requests and schema hashes from one validated inventory. Maintain the registry description and version in `server.json`. Publish these artifacts after the deployed inventory matches that release.

Run `npm test` and `npm run demo` before publishing changes. Keep provider namespaces, existing listing identities and saved wallet purchase state unchanged.

Gemini CLI installs the latest GitHub release by default. Keep one platform-independent archive on that release, with `gemini-extension.json`, `GEMINI.md` and the research skill at their repository paths. Match the release tag to the version in `gemini-extension.json`. When publishing a ZIP for another client, leave the Gemini-compatible release marked Latest. Verify a fresh install from the repository URL without a version override. [Google’s extension release guide](https://github.com/google-gemini/gemini-cli/blob/main/docs/extensions/releasing.md)

## Support

Report integration issues in this repository. For account, service or private security reports, contact [support@beliefstate.ai](mailto:support@beliefstate.ai). See the [MCP setup guide](https://docs.beliefstate.ai/guides/mcp-server) for usage and [beliefstate.ai](https://beliefstate.ai) for service information.

## License

[MIT](LICENSE) covers the Gemini configuration, context and Postman collection.
[MIT](LICENSE) also covers the workflow code. Research samples retain the service
data terms and their stated provenance and limitations.
The ClawHub connection instructions use [MIT-0](https://spdx.org/licenses/MIT-0.html), as declared
in its frontmatter. Hosted research access and data remain subject to
[BeliefState's service terms](https://beliefstate.ai/terms).
