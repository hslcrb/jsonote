# README distribution review · 2026-12-07

Base commit: `82c4f23e1b3540443ac602f2b0d6988e321dfbf8`. Branch: `feature/20261207-readme-review`.

## What was misleading

The root README advertised v1.0.5 installer filenames and a live Auto-CD badge. The current source manifest is version 1.0.10. The public GitHub latest-release endpoint returned v1.0.10 with zero attached assets on December 7, 2026, and the current tree contains only `.github/workflows/auto-cd.yml.txt`, not an active YAML workflow. The guide could therefore send a new user looking for an installer that the latest public release does not supply.

Removed the stale hard-coded version headings, installer names and active-workflow badge. Added a dated public-release observation, source-run fallback and explicit separation of packaging configuration from published/tested installers. Linked the archived workflow and the existing integrated history. Existing local/web/GitHub functionality is not newly certified by this edit. No draft-release details are included.

## Scope and verification

Read the full README, all three CONTRIBUTING editions, package manifest and integrated history. Followed the contribution guide's feature branch convention. This documentation change does not alter any workflow, tags, release assets or runtime code.

Checked the current public latest-release metadata and the source-tree destinations of the added manifest, history and archived-workflow links. The previous relative Releases link was a GitHub repository route, not a missing filesystem asset; it is now a clear public releases URL.

No Electron packaging, Docker pull, dependency installation, application build, linter or platform runtime test was performed. Existing contribution-guide statements about automatic delivery describe the earlier workflow; the current README status is grounded in the inspected tree. The existing runtime requirement Node.js >=22.12.0 matches the current manifest.

## Linked language editions

The root README directly links its Korean and Japanese editions. Reviewing them found the same stale installer names, active-workflow badge and unsupported availability claim. Applied the same dated public-release observation, source-run fallback, archived-workflow status and integrated-history link in both languages. Read both translated READMEs in full; kept unrelated descriptions and commands intact. The added links resolve to the same inspected public source and release targets.
