# JobFinder — Human-in-the-loop AI job discovery demo

Status: `LOCAL_SANITIZED_PORTFOLIO_DEMO`

## What this is

JobFinder is a local standalone portfolio demo for an AI-assisted job discovery workflow. It shows how sanitized fixture data can become a ranked, explainable, human-reviewed opportunity flow while keeping every real-world action locked behind human approval.

This demo app is local-only even when its source is published as a public portfolio repository. It has not been deployed, connected to payment, connected to auth, connected to a database, connected to live accounts, or launched as a product.

## What it demonstrates

- Target-profile-driven role review.
- Sanitized ranked opportunity queue.
- Role detail and match explanation.
- Packet preview with missing information and local review next steps.
- Approval queue pattern.
- Human-in-the-loop safety boundary.
- Portfolio-safe repo structure for later review.

## Current status

- Demo mode: static sanitized fixture data only.
- App shell: plain local HTML/CSS/JS.
- Live source refresh: disabled.
- Auth: not included.
- Payment/billing: not included.
- Database: not included.
- Applications/outreach: not included.
- Production/SaaS/customer/app-store readiness: not claimed.

## Demo workflow

1. Review the demo target profile.
2. Open the ranked queue.
3. Inspect the canonical Aircall demo scenario.
4. Review packet preview and missing information.
5. Confirm external action remains locked.
6. Use the publish checklist before any future public push.

## Architecture overview

```text
Static sanitized fixture data
  -> demo app shell
  -> ranked queue view
  -> role detail / packet preview
  -> approval queue readout
  -> external-action lock
```

Current demo files:

- `index.html` — standalone demo page.
- `styles.css` — local demo styling.
- `app.js` — fixture loader and renderer.
- `data/` — sanitized JSON fixtures.
- `src/demo-check.mjs` — local scaffold check.
- `screenshots/jobfinder-demo-repo-local-app.png` — single sanitized screenshot candidate.
- `docs/` — publish checklist and supporting notes.

## Screenshot

Included local screenshot candidate:

```text
screenshots/jobfinder-demo-repo-local-app.png
```

The screenshot is a sanitized local demo screen. It still requires Cameron approval before any future public push.

## Tech stack

Current demo: plain static HTML/CSS/JS plus JSON fixtures. No package install is required.

A future version may use React/Vite or Next.js only after a separate framework decision. No new framework or package install is included here.

## What is not included

- No GitHub push.
- No deployment or public URL.
- No payment/subscription setup.
- No auth provisioning.
- No database provisioning.
- No live source refresh.
- No external account setup.
- No application submission controls.
- No employer outreach automation.
- No production/SaaS/customer/app-store/autonomy readiness claim.

## Safety / human-in-the-loop model

JobFinder supports local review. It does not submit applications, send outreach, email employers, message on LinkedIn, contact employers, or activate agents. Any future real-world action would require a separate explicit approval naming one role, one target, one action, and exact materials.

## Local run instructions

From the demo repo directory:

```bash
python3 -m http.server 4177
```

Then open:

```text
http://127.0.0.1:4177/index.html
```

Local checks:

```bash
node src/demo-check.mjs
node --check app.js
node --check src/demo-check.mjs
```

The app loads fixture files from `data/*.json`. It does not call live sources or external APIs.

## Screenshot / demo flow

Recommended walkthrough:

1. Hero / project pitch.
2. Target Profile.
3. Source Refresh Summary.
4. Ranked Queue.
5. Canonical Aircall Role Detail.
6. Packet Preview.
7. Approval Queue Summary.
8. External Action Lock.
9. Public-safe claims and blocked claims.

## Not-yet-built

- Real public GitHub repo.
- Hosted deployment.
- Auth/accounts.
- Database persistence.
- Payment/billing.
- Live source refresh.
- Public screenshot set beyond the single approved local candidate.
- Mobile/app-store implementation.

## License

Proprietary / all rights reserved. No open-source license is granted. See `LICENSE-DECISION.md`.

## Future deployment placeholder

A future hosted static demo should use the same sanitized fixture-only posture and must be separately approved before any public URL exists.

## Roadmap

1. Review standalone demo app copy and fixture behavior.
2. License selected: proprietary / all rights reserved.
3. Exact public repo source approved for `jobfinder-demo`.
4. Screenshot approved: `screenshots/jobfinder-demo-repo-local-app.png`.
5. GitHub source publish approved for the exact staged directory only.
6. Hosted static demo only after separate deployment approval.

## Public-safe claims

Safe wording:

> JobFinder is a local AI-assisted job discovery demo that ranks sanitized opportunity data against a demo target profile, explains match quality, prepares local review packet context, and keeps applications/outreach locked behind human approval.

Do not claim production readiness, SaaS readiness, customer readiness, app-store readiness, autonomous applications, employer outreach automation, guaranteed matching, or that any application was submitted through this demo.
