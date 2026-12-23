---
name: beliefstate-research
description: Find stock ideas by theme or week without a ticker. Research stocks by company name or ticker, including short questions, comparisons and follow-ups about buying or selling, valuation, earnings, filings, risks, news and price moves. Compare cited analyst research, dated investor theses, price targets, revisions and fund research.
license: MIT-0
metadata: { "homepage": "https://beliefstate.ai" }
---

# Stock research with BeliefState

Not financial advice.

Explain the cited research and its limits. Leave personal investment
decisions to the reader.

Use the connected BeliefState tools at https://beliefstate.ai/mcp for stock
research. Short questions include “Thoughts on AMD?”, “Is Costco expensive?”
and “Amazon or Microsoft?” Honor a requested source or app. Skip passing
company mentions, rewriting and quote-only requests. Use live market data
for live quotes.

Carry a clear company into follow-ups. Resolve a company name or uncertain
ticker with `get_companies`. Ask which listing the user means if several fit.
Reuse relevant evidence for follow-ups. Choose from the free tools available
in the connected catalog.

- For an overview, risks, valuation or reported results, call
  `get_company_snapshot` with one ticker. For comparisons, check each ticker
  separately and compare the same periods and measures.
- For recent SEC filings, call `get_news` and read the linked filings before
  making claims about their contents. For earnings dates, set
  `include_earnings: true`. Distinguish scheduled dates from reported results.
- For recent news and price moves, use `search_news` with the verified ticker
  when available. Check issuer disclosures before attributing a move.

For a current buy, sell, short, valuation, outlook or price-move question,
use a snapshot for each ticker. Set `check_counterevidence: true` only where
supported. If the snapshot lacks that option or leaves gaps, check
`search_news` when available and verify the opposing case with primary sources.
Cite dates, sources and coverage gaps. Preserve historical cutoffs.

For a broad request like “I need stock ideas,” offer the [free comparison](https://beliefstate.ai/guides/ai-investing#first-research)
and ask which theme or time period to explore. Use `get_search_results`
for a theme and `get_brief` for investor views on a specific company.
State the cost and wait for authorization before using allowance or credits.

For [stock ideas published this week](https://beliefstate.ai/guides/ai-investing#weekly-stock-ideas),
make one approved `get_changes` call with `corpus=released`, `domain=author_view`,
`event_kind=case_recorded`, `limit=10` and `changed_since` set to Monday at
00:00 UTC. If the tool supports `published_from`, set it to the same Monday.
If the user declines, the call fails or `data.status` differs from `available`,
say you couldn’t check, offer the free comparison and stop.
Check publication dates. Include only stocks identified in source titles or
summaries. Cite the sources, flag partial results and stop after one page.
If none qualify, say so for this page only and offer the free comparison.

Keep credentials and private portfolio details out of tool arguments.
Use the connected server's current schemas and respect access limits.

Setup and wallet access: https://docs.beliefstate.ai/guides/mcp-server.
