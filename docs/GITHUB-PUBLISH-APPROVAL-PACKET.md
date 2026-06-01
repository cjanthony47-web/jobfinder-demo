# GitHub Publish Approval Packet

Status: `PUBLISH_APPROVAL_PACKET_READY_LOCAL_ONLY`
Date: `2026-06-01 UTC`

## 1. Repo strategy

Recommended strategy: publish a **sanitized demo-only public portfolio repo first**, while keeping any real product/private beta work private.

Rationale:

- It proves portfolio-grade product thinking without exposing private working-system internals.
- It keeps live source refresh, auth, billing, database, applications, and outreach out of scope.
- It lets Cameron show a clear AI-assisted workflow artifact before building product infrastructure.

## 2. Proposed repo name

Recommended:

```text
jobfinder-demo
```

Acceptable alternatives:

```text
ai-jobfinder-demo
human-in-the-loop-jobfinder-demo
```

Recommendation: use `jobfinder-demo` unless Cameron wants stronger AI positioning in the repo name.

## 3. Proposed visibility

Approved visibility for this publish mission: `public`, after Cameron approved the exact staged source directory, screenshot set, proprietary/all-rights-reserved license posture, and first push.

Until then: local-only.

## 4. Files to include in future public repo

Recommended include list:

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
src/demo-check.mjs
```

## 5. Files to exclude from future public repo

Exclude:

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

## 6. Screenshot approval

Current screenshot candidate:

```text
screenshots/jobfinder-demo-repo-local-app.png
```

This file is acceptable for Cameron review, but it still requires explicit Cameron approval before a future public push.

## 7. README readiness

README is close to publish-ready for a sanitized demo repo.

Current README correctly states:

- local-only;
- sanitized fixture data only;
- no GitHub push yet;
- no deployment/public URL;
- no payment/auth/database;
- no applications/outreach;
- no production/SaaS/customer/app-store/autonomy readiness claim.

Before public push, final-review README for:

- license choice;
- exact screenshot file names;
- no private path references;
- no unsupported production or autonomy claims.

## 8. License decision

License posture approved for the first public repo: **proprietary / all rights reserved**.

No open-source license is granted. This protects product optionality while allowing the repository to function as a public portfolio/demo artifact.

## 9. Security/privacy checklist

Before public push:

- [ ] No real `.env` file.
- [ ] `.env.example` contains placeholders/demo flags only.
- [ ] No secrets, tokens, cookies, credentials, API keys, or private config.
- [ ] No raw source artifacts.
- [ ] No cron artifacts.
- [ ] No private local host paths.
- [ ] No personal contact data.
- [ ] No private application materials.
- [ ] No external account screenshots.
- [ ] No live API calls.
- [ ] No external CDNs.
- [ ] No auth/payment/database provisioning.
- [ ] No deployment configuration unless separately approved.
- [ ] No controls implying external execution.

## 10. Exact final review checklist

Before a future publish mission:

- [ ] Run `node src/demo-check.mjs` inside the demo repo.
- [ ] Run scanners for secrets, private paths, and forbidden readiness claims.
- [ ] Confirm screenshot set is copied only after Cameron approval.
- [ ] Confirm license decision is written.
- [ ] Confirm README matches exact included files.
- [ ] Confirm no private evidence paths remain in public-facing files.
- [ ] Confirm no Git remote exists unless the future mission explicitly creates one.
- [ ] Cameron approves exact repo contents.
- [ ] Cameron approves first GitHub push.

## 11. Publish steps for future mission

Future mission only. Do not run these now.

Manual/command outline:

```bash
# From a clean temporary/public repo staging directory:
mkdir jobfinder-demo
cd jobfinder-demo

# Copy only approved files from this demo repo.
# Re-run local checks.
python3 -m http.server 4177
node src/demo-check.mjs

# Initialize repo only after Cameron approval.
git init
git add .
git commit -m "Initial sanitized JobFinder demo"

# Add approved remote and push only after explicit approval.
git remote add origin <approved-public-repo-url>
git push -u origin main
```

Hard gate: the remote URL and first push require explicit Cameron approval in the future publish mission.

## 12. Rollback / unpublish notes

If something is accidentally published:

1. Immediately make the GitHub repo private or delete it.
2. Rotate any exposed secrets if any were ever found.
3. Remove cached public screenshots if they contained private data.
4. Create a remediation note documenting exactly what was exposed and what changed.
5. Rebuild a clean public repo from an approved file list.

No rollback action is needed now because this local package has not been published.

## 13. Cameron approval line

Cameron approval required before any future GitHub push:

```text
I approve publishing the staged sanitized JobFinder demo repo as `jobfinder-demo`, with the exact staged files, selected license, approved screenshot, and first GitHub push.
```

Approval has not been given.
