# Live-release evidence gates

As of 2026-11-09: **SaaS production readiness is unverified.** This is an evidence checklist, not deployment authorization. This PR changes marketing copy/tests/documentation only. Do not merge, deploy, change DNS/secrets/account rules, or create infrastructure as part of this audit.

Marketing liveness (`harboriq-marketing`, assistant disabled, version unknown in the supplied observation) is not evidence that a customer can safely operate the SaaS. Passing marketing-site tests is not platform acceptance. Do not publish completion/test counts without accessible evidence identifying count, scope, commit, and date.

## Required gates

Every gate is **pending** unless release-specific evidence and an accountable owner are recorded. Record dated artifact links and exact release SHA, environment, expected/observed results, reviewer, and unresolved findings. Never place credentials, recovery codes, sensitive tenant records, or payment data in this document.

| Gate | Required evidence before a readiness claim | Current disposition / owner needed |
| --- | --- | --- |
| Domain and owner access/recovery | Verify intended domain/project ownership, TLS, canonical origin, owner login, MFA, delegated access, and tested recovery procedure through authorized owners; confirm marketing and SaaS entry points | Pending owner verification. Historical README domain/alias record is not current proof. No DNS/account changes made |
| Core persisted workflow | On an identified SaaS commit/environment, create customer and vessel, schedule/assign work, record technician findings, approve estimate, issue invoice, view portal; reload/re-login and confirm durable state, error handling, and offline reconciliation | Pending product-owner acceptance; no full browser or production E2E executed by this audit |
| Two-tenant isolation and RBAC | Two distinct tenants with representative roles; attempt cross-tenant read/write/export/object access and role escalation, including direct API calls; verify RLS coverage, denial, and auditable outcomes | Pending security/product review; design descriptions are not test results |
| Payment safety and test-mode flow | Test-mode invoice/payment/refund lifecycle; signed webhook validation, duplicate/replayed/out-of-order events, tenant/account mapping, idempotency, failure/retry handling, and reconciliation. Distinguish test keys/environment from live mode without disclosing values | Pending payments owner; no live charge or webhook mutation authorized |
| Delivered transactional email | Verify actual receipt of relevant invitations, recovery, invoice, and status messages in controlled mailboxes; check sender authentication, tenant routing, retries/bounces, and sensitive content handling | Pending delivery evidence; a queued API response is not proof of delivery |
| Migrations, backups, recovery | Record migration plan and rehearsal, schema/version compatibility, backup ownership/retention, isolated restore test, reconciliation, rollback procedure and measured recovery objectives | Pending operations owner; no database mutation performed here |
| Observability | Exact deployed version, health vs readiness distinction, redacted structured logs, error tracking, payment/email failure alerts, synthetic checks, escalation owner, and evidence alerts reach that owner | Pending. Supplied version is unknown; liveness alone does not close this gate |
| Security findings | Triage dependency advisories and code/security scan findings against the actual deployed runtime; document affected paths, remediation or explicitly accepted risk, and re-test evidence | Pending security owner. Baseline CI advisory step is non-blocking; green CI does not close findings |
| Release safeguards | Verify PR/review/status-check enforcement for `main`, trusted deployment source, secret scan, rollback authority, and explicit release approval | Pending owner. GitHub branch listing on 2026-11-09 reports `protected: false`, contrary to the former README claim. No rules changed |
| Exact release commit and tests | Record marketing and SaaS SHAs separately, lockfile identity, dated CI URLs, named suites/counts/scope, build artifacts, acceptance evidence, and limitations; retest changed code on the candidate SHA | Pending release owner. No production release SHA or SaaS acceptance evidence established |
| Copy/legal/assets | Review source-copy register, scope/status accuracy, privacy/early-access paragraph edits, preserved securities disclaimer, and provenance/crop of the requested founder photo | Legal review and supplied portrait binary pending. No claim of counsel approval |

## Accessible CI evidence

- Baseline `main`: `7489d8dfb10af7a683c66824fdc25fb36f3376e7`.
- [Marketing CI run 41547991333](https://github.com/coryelliott2016-eng/harboriq-marketing-site/actions/runs/41547991333), 2026-11-02: build and secret scan succeeded. This is marketing-repository evidence only.
- Build job `125628168516` logs show the production dependency audit exited 1 with **18 advisories (10 moderate, 7 high, 1 critical)**; workflow uses `continue-on-error: true`. These are historical audit results, not a fresh dependency scan or proof of exploitability. Examples include `proxy-addr`, `path-to-regexp`, `source-map-js`, and `zod`; triage against deployment is required. No dependency or lockfile change is made by this copy audit.
- Initial PR CI run `42603015851` at planning SHA `2f7f5629fbf9920df1b8be7ff9cff1e1de77a0cd`: `action_required`, zero jobs/logs returned. This is not a successful check of the updated PR. Do not approve or rerun without the repository owner's authorization.
- Implementation PR CI [run 42604319507](https://github.com/coryelliott2016-eng/harboriq-marketing-site/actions/runs/42604319507) at `3522a9136fce8331b39ebf8ecd4d8b96fe6fbcce`: also `action_required`, zero jobs/logs returned. Owner action remains required; local success does not replace authorized PR CI.

## Local validation of this PR

Validation date: 2026-11-09. Implementation/tested marketing commit: `3522a9136fce8331b39ebf8ecd4d8b96fe6fbcce` (not a deployed release SHA). Builds ran on the same implementation before commit; typechecks and both test suites passed again on that commit. Subsequent changes only record these results. Commands run from the repository root. This section describes local marketing validation, not SaaS, production, or acceptance evidence.

| Command / check | Result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Passed; existing lockfile retained; deprecation/install-script warnings emitted |
| `node --test tests/claims.test.mjs` | Passed: 4 source-level marketing claim tests, 0 failures; initial failure confirmed stale About claims were detected; includes matching homepage/FAQ/structured-data guard |
| `npm run check` | Passed after copy updates |
| `npm run check:api` | Passed |
| `npm run test:api` | Passed: 13 marketing API runtime tests, 0 failures; fail-closed paths tested without live storage/provider |
| `npm run build` | Passed: client and Express server build |
| `npx vite build` | Passed: existing CI client production build |
| Existing CI fundraising/certification `grep -rInE` guards against `client/src`, `api`, `server` (and `scripts` for fundraising) | Passed: no matches; exact patterns remain in `.github/workflows/ci.yml` |
| `git diff --check` | Passed |
| `npx vite preview --host 127.0.0.1 --port 4173` plus Playwright browser tools | Local production-client smoke check passed: 16 routes plus not-found rendered expected headings/titles/canonicals; no targeted stale claims in rendered text; investor status button scrolled to section, FAQ JSON-LD held revised availability answer, retained portrait loaded |
| Changed-file secret scan | Passed: no secrets detected before implementation commit |
| CodeQL | Passed on implementation commit: 0 JavaScript alerts, 0 Actions alerts |
| Read-only change review | No significant issues found |

Build warnings: PostCSS plugin omits the `from` option; a minified client chunk exceeds 500 kB. No new build/lint tooling or dependencies were added. There is no separate lint script in `package.json`.

The browser check used local static Vite preview, not production. Forms correctly showed unavailable state; no inquiry was submitted. Local `/api/*` requests were static-server fallbacks, not live API or persistence evidence. The browser console showed an autocomplete advisory on the team-token input, with no runtime error observed. The default local build canonical origin was `https://harboriq.com`; this is build behavior, not verification of domain ownership or DNS. The current portrait loaded; it is not the requested new photograph.

Remaining blockers: supplied photograph ingestion; legal review of stage/scope wording; owner review of branch protection and domain/access recovery; advisory triage; current authorized PR CI; and every SaaS acceptance/release gate above. No production changes were made.

No persisted SaaS workflow, two-tenant exercise, payment, email delivery, backup restoration, live assistant response, or full production browser E2E has been executed in this task. Closing these gates requires separate authorized work and evidence, not stronger marketing wording.
