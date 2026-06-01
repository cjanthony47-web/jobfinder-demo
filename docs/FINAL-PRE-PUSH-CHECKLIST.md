# Final Pre-Push Checklist

Status: `LOCAL_PRE_PUSH_CHECKLIST_READY`
Date: `2026-06-01 UTC`

This checklist is for a future approved GitHub publish mission. Do not execute push steps until Cameron approves the exact staged contents, license, screenshot set, and first push.

## 1. File tree review

- [ ] Review the staged file tree.
- [ ] Confirm every staged file is intended for the public repo.
- [ ] Confirm no private evidence/source/workflow/runtime files are staged.
- [ ] Confirm no private config, memory/bootstrap, agent, cron, or private operator files are staged.
- [ ] Confirm no raw source artifacts, private application materials, or raw receipts are staged.

## 2. License decision

- [ ] Cameron chooses license approach: MIT, Apache-2.0, proprietary/all rights reserved, or no license yet.
- [ ] `docs/LICENSE-DECISION.md` and root `LICENSE-DECISION.md` are reconciled before public push.
- [ ] README reflects the selected license posture if needed.

## 3. Screenshot approval

- [ ] Cameron approves `screenshots/jobfinder-demo-repo-local-app.png` for public repo inclusion.
- [ ] No other screenshots are included unless separately redacted/rebuilt and approved.
- [ ] Confirm no private paths, secrets, personal contact data, private terminal output, or misleading readiness language are visible in screenshots.

## 4. README / claim review

- [ ] README states local-only demo.
- [ ] README states sanitized fixture data only.
- [ ] README states no applications/outreach.
- [ ] README states no production/SaaS/customer/app-store/autonomy readiness claim.
- [ ] README does not imply hosted product, real users, paying customers, or external execution.

## 5. No secrets check

Run from the staged repo root:

```bash
grep -RInE 'api[_-]?key|secret|token|credential|cookie|password|PRIVATE KEY|client_secret' . --exclude-dir=.git || true
```

Expected result: only checklist or safety-boundary references, no real secret values.

## 6. Private-path / raw-artifact check

Search staged files for absolute home-directory paths, user-directory paths, private workspace markers, internal evidence markers, source-ingestion references, and cron-log references.

Expected result: no private paths or raw artifacts are included.

## 7. Overclaiming check

Search for unsupported positive claims:

- production readiness;
- SaaS readiness;
- customer readiness;
- app-store readiness;
- autonomous applications;
- employer outreach automation;
- guaranteed matching;
- completed applications;
- paying customers;
- deployment/public launch.

Expected result: only blocked-claim or safety-boundary language remains.

## 8. External-action controls check

- [ ] No UI control says Apply, Submit, Send, Outreach, Execute, Auto-Apply, or Contact Employer.
- [ ] Any mention of application/outreach is a blocked/false/no-action boundary.
- [ ] No application POST or employer contact is implied.

## 9. Local validation

Run from the staged repo root:

```bash
node src/demo-check.mjs
node --check app.js
node --check src/demo-check.mjs
```

Optional local visual check:

```bash
python3 -m http.server 4177
```

Then open:

```text
http://127.0.0.1:4177/index.html
```

## 10. Approval gate

Required before public push:

```text
I approve publishing the staged sanitized JobFinder demo repo as `jobfinder-demo`, with the exact staged files, selected license, approved screenshot, and first GitHub push.
```

## 11. Exact future push steps

Future mission only after approval:

```bash
node src/demo-check.mjs
node --check app.js
node --check src/demo-check.mjs

git init
git branch -M main
git add .
git commit -m "Initial sanitized JobFinder demo"
git remote add origin <approved-public-repo-url>
git push -u origin main
```

Hard gate: remote creation and push require explicit Cameron approval.

## 12. Rollback notes

If a future public push exposes something unintended:

1. Immediately make the repository private or delete it.
2. Rotate any exposed secrets if any were ever present.
3. Remove exposed screenshots/assets from public surfaces.
4. Rebuild a clean public repo from an approved file list.

No rollback action is needed now because no GitHub push, deployment, or public repo creation occurred.
