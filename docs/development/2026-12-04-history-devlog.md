# Integrated history development log — 2026-12-04

Baseline: `cf2952ceca621ff737dc1cce1b585269cb1f8b42`. Reviewed the note type, storage implementation, sync/MCP source excerpts, CSS, language context, package and README; inspected an initial commit-list page. This is not exhaustive history research.

## Implementation

One Markdown source contains six paired KO/EN/JA sections with fifteen immutable evidence links. A deliberately narrow Markdown grammar rejects missing languages, duplicate IDs, unsafe markup/links and numerical or reference mismatch. The generator produces `src/app/history/page.tsx` deterministically with React text nodes, native anchors and the application's CSS variables/classes. `npm run build` and `npm run dev` generate first; `npm run history:check` detects drift; `npm run history:test` exercises the parser. `/history` is the proposed new route. Existing notes, storage, MCP and settings remain unchanged. No dependencies were added.

## Preflight and limits

`git clone --no-single-branch https://github.com/hslcrb/jsonote.git source` failed (128): `fatal: unable to access 'https://github.com/hslcrb/jsonote.git/': Could not resolve host: github.com`. `npm ping --fetch-retries=0 --fetch-timeout=5000` failed (1): `getaddrinfo EAI_AGAIN registry.npmjs.org`. Node v22.16.0, npm 10.9.2; Next/React modules not locally installed. Initial parser and render functions executed on the actual Markdown via connector orchestration to generate the checked-in TSX; CLI and test suite not yet executed at this checkpoint. Full Next build, browser accessibility and product regression not certified. No Actions, merge or deployment performed.

The source document is a partial historical narrative, not a claim of lossless synchronization or full release verification. Next: complete parent-by-parent evidence, actual CLI tests and full checkout/build/browser regression in an authorized environment.

## Follow-up investigation and actual validation

The fixed baseline main commit listing returned 165 unique commits across 9 pages (20 × 8 + 5), 164 parent edges, one root (`f6f566b0866c91c8c7f950e60f076642d721ea8a`), no missing parent in the retrieved main set. All 11 returned original tag refs peel to commits in that set. This is main/tag ancestry metadata coverage, not complete semantic diff coverage. Six selected commit payloads and bounded patch excerpts were retrieved: the root initializes Next 16.1.3 and React 19.2.3; `7d79f958` adds a Table editor icon/import; `0322b29c` initializes a dated journal note with diary tag and template; `e011b058` adds optional schema version and changes logo font to the global CSS variable; `88e55f5e` reduces radii/shadows and simplifies footer controls; `cf2952ce` identifies the preserved workflow text. Full patch review, visual asset reconstruction and original contributor attribution remain incomplete.

Local mirror (not full checkout) on Node v22.16.0/npm 10.9.2: Git blob IDs for the generator `1d637b7e535e56bea18dce7c45fc24d0a59f5879`, test `71eb12f3cfa2f2839ad5b32d131052c0a7d27083`, Markdown `7cf9ecfe2d8e3af1d6d9949fc0360d8f56c2f55d`, package `45afb19cd75e42a2588f7c8c944deb2807fab402` matched fetched remote content exactly.

| Actual command / test | Result |
|---|---|
| `node scripts/generate-history.mjs` | exit 0; TSX blob `78280e0d72888c90427476800be3a94e35dd0593` equals remote |
| `node --test scripts/history.test.mjs` | exit 0, 7/7 tests pass |
| `npm run history:check` with deliberately stale local TSX | exit 1, Error: Stale generated history; regenerate/check exit 0 and restored blob |
| `npm run build` | prebuild generated successfully; Next build exit 127, `sh: 1: next: not found` |
| TypeScript 5.8.3 transpileModule | syntax transpile succeeded; not a full type check |
| Chromium offline fixture, 320/768/1440 × light/dark | 6/6 targeted DOM/layout/keyboard/contrast checks pass; fixture derived from TSX via lightweight JSX serializer and subset of current CSS; not Next runtime |

Browser file navigation failed with `Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR`. Using Playwright set_content on the locally generated fixture text (no restricted origin access), checked one main/H1, 3 language articles × 6 sections, 45 evidence links, no horizontal overflow, first Tab focus and Enter on English anchor, main scroll and text contrast (18.4:1 dark, 15.6:1 light). External fonts, full product UI/theme initialization, actual Next /history navigation, screen readers, storage/sync and other product regressions remain untested. Production build and deployment remain unverified. No Actions, merge or deployment requested or executed.
