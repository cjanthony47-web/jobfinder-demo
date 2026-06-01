# GitHub Publish Checklist

Status: `PUBLISHING_NOT_APPROVED`

Do not push this scaffold to GitHub until every item below is complete and Cameron explicitly approves the exact repo contents. Cameron final approval before push is mandatory.

## Content review

- [ ] README reviewed for public-safe wording.
- [ ] Demo fixtures reviewed for no private data.
- [ ] Screenshot set selected and redacted.
- [ ] Screenshot manifest updated if files are copied.
- [ ] License decision completed.
- [ ] `.env.example` contains placeholders only.
- [ ] No real `.env` exists.
- [ ] No secrets, tokens, cookies, credentials, private config, raw source responses, or cron logs.
- [ ] No private local paths or private evidence chains.
- [ ] App UI contains no private local paths.

## Claims review

- [ ] No production/SaaS/customer/app-store readiness claim.
- [ ] No autonomous application claim.
- [ ] No employer outreach automation claim.
- [ ] No guaranteed job matching claim.
- [ ] No real application/outreach state is represented.
- [ ] Aircall is framed as a canonical demo scenario, not a completed application.

## Technical review

- [ ] Demo runs locally with static fixtures.
- [ ] Sanitized fixture data only; no live data dependency.
- [ ] No package install required unless separately approved.
- [ ] No external CDNs.
- [ ] No external API calls.
- [ ] No external account setup.
- [ ] No deployment config added unless separately approved.
- [ ] No auth/database/payment provisioning.
- [ ] No live source refresh.
- [ ] No secrets or real env values.
- [ ] No misleading production copy.

## Final approval

- [ ] Cameron approves exact repo contents.
- [ ] Cameron approves license.
- [ ] Cameron approves screenshots.
- [ ] Cameron approves first GitHub push.
