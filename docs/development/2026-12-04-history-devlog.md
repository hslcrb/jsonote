# Integrated history development log — 2026-12-04

Baseline: `cf2952ceca621ff737dc1cce1b585269cb1f8b42`. Reviewed the note type, storage implementation, sync/MCP source excerpts, CSS, language context, package and README; inspected an initial commit-list page. This is not exhaustive history research.

## Implementation

One Markdown source contains six paired KO/EN/JA sections with fifteen immutable evidence links. A deliberately narrow Markdown grammar rejects missing languages, duplicate IDs, unsafe markup/links and numerical or reference mismatch. The generator produces `src/app/history/page.tsx` deterministically with React text nodes, native anchors and the application's CSS variables/classes. `npm run build` and `npm run dev` generate first; `npm run history:check` detects drift; `npm run history:test` exercises the parser. `/history` is the proposed new route. Existing notes, storage, MCP and settings remain unchanged. No dependencies were added.

## Preflight and limits

`git clone --no-single-branch https://github.com/hslcrb/jsonote.git source` failed (128): `fatal: unable to access 'https://github.com/hslcrb/jsonote.git/': Could not resolve host: github.com`. `npm ping --fetch-retries=0 --fetch-timeout=5000` failed (1): `getaddrinfo EAI_AGAIN registry.npmjs.org`. Node v22.16.0, npm 10.9.2; Next/React modules not locally installed. Initial parser and render functions executed on the actual Markdown via connector orchestration to generate the checked-in TSX; CLI and test suite not yet executed at this checkpoint. Full Next build, browser accessibility and product regression not certified. No Actions, merge or deployment performed.

The source document is a partial historical narrative, not a claim of lossless synchronization or full release verification. Next: complete parent-by-parent evidence, actual CLI tests and full checkout/build/browser regression in an authorized environment.
