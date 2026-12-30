---
name: get-started
description: Help a user who requests BeliefState setup connect their account, check free research access or choose a first stock research question.
---

# Get started with BeliefState

Not financial advice.

Keep the company, topic, date and source the user requested. If they only want
setup, explain how to sign in through Claude’s BeliefState connector. Never ask
for passwords, keys or portfolio details. If they want to try it, offer a free
company snapshot or recent SEC filing links for a ticker they name.

- Use `get_companies` to clarify ambiguous listings. For free reported results,
  use `get_company_snapshot` with the requested ticker. For SEC filing links,
  use `get_news` with a confirmed U.S. ticker such as `NVDA`. Omit `limit`
  unless needed. Use an integer from 1 to 10, never a quoted number.
  Cite dates and sources.
- Installing, signing in, running setup and viewing starter questions give no
  permission to spend. Explain the cost and wait for explicit permission
  before using allowance or credits.
  Respect free-only requests. For one approved standard research request,
  use `get_brief` with a ticker for a company or with `topic` alone for a
  recent bullish view on a theme when supported. If the schema lacks `topic`,
  choose `get_search_results` with `q` before making the request. Use that
  search for bearish or historical themes with the requested filters.
  Never pass `check_counterevidence` to `get_brief`. A one-call approval ends
  after that call, even on an empty result or error.
- Send only the public research inputs needed. If access is blocked, explain
  which connection or permission is missing. Offer a free lookup if available.

## After a free snapshot

Answer the question first. Only after a successful free `get_company_snapshot`
for one stock, check `research_coverage.direct_next_call.offer`. Require
`research_coverage.direct` to be `released`, no conflicting coverage flags
and an available `get_brief` for the same ticker and exchange with
`cost.research_requests` equal to 1.

Show the server’s offer once, verbatim, only if it matches this wording for
the returned ticker (include the exchange prefix when supplied).

“Want me to check for a cited investor view on {ticker} and any risks they flagged? This uses one research credit.”

Skip the offer if it is missing, during setup or connection tests, for
batches, comparisons or free-only requests, after a decline or coverage miss,
or if research is already approved. Never repeat the offer in this chat.
Never claim that a recent view exists before checking.

Wait for explicit approval of that one credit. Then call `get_brief` once
with `research_coverage.direct_next_call.arguments` unchanged. Cite the
author, date, source and risks where available. Stop even on an empty
result or error. No retries or extra calls.

## Summarize the research

Summarize the published view, author, publication date, source and risk.
Flag missing evidence. Provide general research only. Leave personal investment
decisions to the user.
