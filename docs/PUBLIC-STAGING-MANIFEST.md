# Public Staging Manifest

Status: `LOCAL_PUBLIC_STAGING_CANDIDATE_READY`
Date: `2026-06-01 UTC`

## 1. Proposed repo name

Recommended repo name:

```text
jobfinder-demo
```

## 2. Proposed visibility

Recommended future visibility:

```text
public
```

Hard gate: future public visibility requires Cameron approval of exact repo contents, license, screenshot set, and first GitHub push.

## 3. Files proposed for public repo

The local staging candidate includes only public-safe demo files:

```text
README.md
index.html
styles.css
app.js
package.json
package-notes.md
.env.example
.gitignore
SECURITY-NOTES.md
PRIVACY-NOTES.md
DEPLOYMENT-NOTES.md
LICENSE-DECISION.md
data/demo-target-profile.json
data/demo-ranked-queue.json
data/demo-source-refresh-summary.json
data/demo-approval-queue.json
data/demo-packet-preview.json
data/demo-app-config.json
docs/ARCHITECTURE-NOTES.md
docs/FIXTURE-DATA-NOTES.md
docs/GITHUB-PUBLISH-CHECKLIST.md
docs/GITHUB-PUBLISH-APPROVAL-PACKET.md
docs/LICENSE-DECISION.md
docs/PUBLIC-STAGING-MANIFEST.md
docs/FINAL-PRE-PUSH-CHECKLIST.md
screenshots/Screenshot-MANIFEST.md
screenshots/Screenshot-SAFETY-REVIEW.md
screenshots/jobfinder-demo-repo-local-app.png
public/index.html
src/demo-app.mjs
src/demo-check.mjs
src/styles.css
```

## 4. Files excluded from public repo

Exclude from the public staging candidate and future public repo:

```text
.env
.env.* except .env.example
node_modules/
dist/
build/
coverage/
.DS_Store
secrets/
*.pem
*.key
*.token
```

Also exclude private evidence directories, raw source artifacts, workflow/runtime files, private app source outside this demo repo, private config, memory/bootstrap files, agent files, cron artifacts, private operator files, raw receipts, and private application materials.

## 5. Fixture data included

Included sanitized fixture data:

- `data/demo-target-profile.json`
- `data/demo-ranked-queue.json`
- `data/demo-source-refresh-summary.json`
- `data/demo-approval-queue.json`
- `data/demo-packet-preview.json`
- `data/demo-app-config.json`

Fixture posture:

- static demo data only;
- no private account data;
- no live source refresh;
- auth/billing/database/external actions disabled;
- application/outreach/employer-contact state is false or blocked.

## 6. Screenshots included or deferred

Included in the local staging candidate:

- `screenshots/jobfinder-demo-repo-local-app.png`

Reason: the screenshot shows the sanitized fixture UI with no personal contact data, no secrets, no live accounts, no action UI, and clear local-only/no-outreach/no-production boundaries.

Deferred / not copied:

- all earlier private/internal screenshots unless separately redacted or rebuilt as sanitized demo assets.

## 7. License decision status

Status: `DECISION_REQUIRED_BEFORE_PUBLIC_REPO`

Default recommendation: proprietary / all rights reserved unless Cameron intentionally wants open-source reuse.

No license is selected yet.

## 8. Known blockers before push

Before GitHub push:

- Cameron must approve exact staged repo contents.
- Cameron must choose and approve license.
- Cameron must approve screenshot inclusion.
- Cameron must approve first GitHub push.
- Final scan should run from the staged directory.
- If license choice changes included docs, staging should be refreshed.
- No deployment should be configured without separate approval.

## 9. Cameron approval checklist

Cameron approval required before any future push:

- [ ] I approve the repo name `jobfinder-demo`.
- [ ] I approve public visibility.
- [ ] I approve the exact staged file list.
- [ ] I approve the included screenshot `screenshots/jobfinder-demo-repo-local-app.png`.
- [ ] I choose and approve the license approach.
- [ ] I approve the README and public claims.
- [ ] I approve the first GitHub push.

Approval line for future mission:

```text
I approve publishing the staged sanitized JobFinder demo repo as `jobfinder-demo`, with the exact staged files, selected license, approved screenshot, and first GitHub push.
```

Approval has not been given.
