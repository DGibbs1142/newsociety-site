# NewSociety site: working notes

Notes from earlier sessions so the next one starts with the context.
Owner: Daniel. Live site: https://newsociety.netlify.app (Netlify site id
`d4ea566d-ca37-4b29-973d-e20bf69d7195`). Repo: DGibbs1142/newsociety-site.
`.claude/` is 404'd on the live site by netlify.toml, so this file is private.

## How changes ship
- Work on a branch, open a PR, merge only when Daniel says so ("merge N").
  The permission check blocks merges he hasn't explicitly approved.
- Netlify is NOT linked to GitHub: merging does not deploy. Deploy only when
  asked ("deploy it"): get a command from the Netlify MCP `deploy-site`
  operation and run it from the repo with
  `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt`.
  Each deploy costs Netlify credits (they ran out once on Nov 6 and Daniel
  upgraded the plan), so batch changes into one deploy where possible.
- Before EVERY deploy, run `python3 integrations/check-site.py .` from main
  (links, script syntax, JSON, netlify.toml, page basics, sw.js version bump).
  Deploy only if it says "All good". A broken deploy costs credits twice.
- The cloud environment "newsociety-site" allows `netlify-mcp.netlify.app`
  and `newsociety.netlify.app`; the Default environment does not.
- Another Claude session also works on this site and on social posting.
  Pull main before starting; don't duplicate its work.
- Bump `CACHE_VERSION` in `sw.js` when changing CSS/JS. The service worker
  precaches only the app shell and caches the rest as visitors browse.

## Newsletter (The Week in Culture, every Sunday)
- SUNDAY AUTOPILOT (PR "Sunday autopilot", Dec 6): Apps Script reads the issue from
  `integrations/google-sheets/next-issue.json` on GitHub main and a DAILY 10 AM ET trigger runs
  `sundaySend()` (sends only if the dateline is that day, any weekday; emails Daniel the
  result). Weekly job: write the issue, `set-next-issue.py`, PR merged before Sunday 10 AM.
  Daniel pasted Code.gs and ran `installSundaySend` (Dec 7): the daily trigger is installed. Details: README.
- Written and sent from Google Apps Script: `integrations/google-sheets/Code.gs`
  (`NEWSLETTER_ISSUE`, then `previewNewsletter()` / `sendNewsletter()`).
- After an issue SENDS (never before): `python3 integrations/google-sheets/add-issue.py .`
  rebuilds `newsletter.html`, `feed.xml`, `stories/`, `sitemap.xml` and the
  share cards in `icons/stories/` (needs Playwright: set
  `NODE_PATH=/opt/node-tools/node_modules`). Then PR, merge, deploy.
  Full routine: `integrations/google-sheets/README.md`.
- Homepage "This week's issue", `/links` "This week", pillar-page cards and
  site search all read the archive, so they update with no other change.
- The welcome email includes the latest issue via `UrlFetchApp` (PR #17).
  Daniel has to paste `Code.gs` into Apps Script, re-authorize and publish a
  new deployment version for that to take effect.

## Open items (as of Nov 27, 2026)
- Site was offline Nov 19-27 (Netlify credits ran out). Daniel bought credits
  Nov 27 (auto recharge: Usage & billing > Configure auto recharge, 500 credits
  for $5 on Personal). The batch (#54-#60, #62-#66) went out in one deploy on
  Nov 27 and the site returns 200 again.
- DEPLOY IN BATCHES from now on: about one deploy a day at most, unless
  something on the live site is broken. Both Claude sessions burned the credits
  with a deploy per PR (team plan: Personal).
- Issue 09 (Sun Nov 29) MERGED Nov 27: Issues 08, the old 09 and 10 never sent
  (subscribers' last email was Issue 07, Nov 8). One standalone Issue 09 is in
  `integrations/google-sheets/issue-09-draft.js`; the Issue 10 draft was removed.
  Issue 08 stays on the site as web-only. Since Nov 27 Code.gs itself holds
  Issue 09 (Daniel pastes the whole file into Apps Script). After 09 SENDS:
  `python3 integrations/google-sheets/add-issue.py .`
- Issue 09 social kit is RETIRED (Dec 4): it matched the never-sent Nov 29 issue. Only the
  moving Witch on the Holy Night Reel was posted (Dec 4, reel/Dgg0jBYR19a). Old notes follow.
- Issue 09 social kit (#64): cards + Reels in `social/issue-09/`, captions in
  `integrations/social/issue-09-captions.md`. Post only AFTER Issue 09 sends.
  Revised Nov 28 from the Instagram numbers: post only Fashion (Mon Nov 30
  morning) and Anime (Wed, a moving Reel). Sports, Music, Pop culture are
  skipped. Scheduled tasks do the posting; plan is in the captions file.
- Instagram lessons (Oct 29-Nov 28, 54 posts): Reels reach ~100-115 accounts,
  photos/carousels ~2. Same-day news Reels with a question do best (130-150
  views, 60-70% skip); static card-zoom Reels lose 83-94% in 3 seconds. Make
  card Reels move: hook on frame one, facts animating in. Instagram posting by
  URL works from raw.githubusercontent.com (main). Check recent media first so
  nothing posts twice.
- Issue 08 (Wed Nov 18) was drafted (#51), archived (#52) and deployed the same
  day at Daniel's request, but it NEVER SENT (confirmed Nov 27), so it is a
  web-only issue. Facts and sources: `integrations/google-sheets/issue-08-notes.md`.
  No emails went out Nov 15 or Nov 22.
- Instagram Reels from the Nov 6 cards: all five are posted (Fashion went up
  Nov 11, 10:31 PM ET, after a session restart delayed it).
  Windsor's cached Instagram data lags on the free plan; if a post call times
  out, ask Daniel to check Instagram rather than retrying.
- Issue pages (issues/<id>.html, #40-#44) have their own share cards, older/
  newer links, and are linked from the archive, RSS, /links and the 404 rescue.
- Daniel chose to keep the homepage as the front page and point social bios at
  `/links` (TikTok and X now; Instagram needs a custom domain first).

- Issue 09 SENT Sun Dec 6 (afternoon), via sundaySend() after Daniel pasted the autopilot
  Code.gs (the morning attempt had not sent). Already archived on the site (#77). The planned Wed Dec 9 Issue 10
  never sent; Issue 10 went to Sunday Dec 13, then weekly on Sundays. Each must be on GitHub main
  (set-next-issue.py) before 10 AM ET on its day.
- Issue 09 REWRITTEN Dec 3 for Sun Dec 6 (PR "Issue 09 for Sunday, December 6"): the Nov 29 version never sent
  (Newsletter tab only has an "Issue 06 sent" stamp), so the number stays 9 with fresh content.
  `issue-09-draft.js` is the stale Nov 29 text; don't archive from it. Code.gs needs Daniel to
  authorize the new scopes (run previewNewsletter, Allow) BEFORE a new web-app deployment version.

## Live news (Dec 6, 2026, #81-#83, deployed)
- `/api/headlines` (netlify/functions/headlines.mts + lib/rss.mts) reads NPR News, BBC US & Canada
  and BBC World RSS: real-time, newest first, deduped, CDN-cached 10 min, last-good copy for 6 h.
  Homepage News card, current-events.html and detail.js related news use it first and fall back to
  GNews (free plan = 12-hour delay). BBC thumbnails are upsized 240 -> 480 (Daniel confirmed
  pictures show). Headline + feed summary + link back only; revisit NPR/BBC terms if ads arrive.
- Homepage live strip (homepage-live.js) refetches every 5 min (1 min during a live game) and on
  tab return; "New" tag on changed cards, "Updated Xm ago" line. Fashion card filters to on-beat
  headlines. Ages show only under 6 h.
- Pillar pages have a static "Our coverage" section (pillar-stories markers) written by
  build-stories.py, so add-issue.py refreshes it. It's for search: those pages were ~240 words.

## Issue 10 and the safety net (Dec 12, 2026)
- The Wednesday Dec 9 Issue 10 (PR #84) was never merged, so it never sent; #84 closed.
  Issue 10 is now SUNDAY Dec 13 (PR #85, `issue-10-notes.md`), carrying over what was
  still current. Heisman winner to be added Sat night before Daniel merges.
  After it sends: add-issue.py, PR, merge, one deploy. Next: Issue 11 = Sunday Dec 20.
- `.github/workflows/issue-merge-reminder.yml` (#86): twice a day (≈6-7 PM ET and 7-8 AM ET)
  comments on any open PR that changes next-issue.json with an issue dated today/tomorrow
  that isn't on main yet. GitHub emails Daniel. Never merges.
- Debate block (#87, deployed Dec 12): labels by age ("last night", "Thursday, Dec 10") and
  hides when `posted` is more than 3 days old. No debate posted since Dec 7 (#8, NBA Cup);
  the posting routine seems stopped. Posting a new one to the `debates` branch brings it back.
- Debates back (Dec 12): #9 (Celtics win the NBA Cup) was posted by hand that morning; debates.json
  updated to #9. Cause of the gap: the evening slot was one-shot reminders and was never recreated
  as a routine on Dec 5. New routine "NewSociety evening debate" (trig_01HFup4BpD6hF4PLCjEeb7Bf),
  daily 6:13 PM ET, fresh session: skips if a debate already went up that day, otherwise picks,
  verifies, renders (anim.cjs), posts via Chrome (Windsor IG fallback), updates PLAYBOOK §2,
  debates.json and the HQ dashboard. Daniel must add the Windsor connector on the routine page.

## Issue 10 sent day (Dec 13, 2026)
- Issue 10 (Heisman winner Jeremiah Smith added Sat night) was merged at 10:01 AM ET Sun,
  right at the 10 AM check, so it may have missed it. Fix in PR "1 PM catch-up send":
  `sendCatchUp()` at ~1 PM ET sends today's issue if anyone is still unsent; silent otherwise.
  Daniel must paste Code.gs and run installSundaySend once. Launch-party line softened to
  "plans are in the works" everywhere (Daniel, Dec 12). Next: Issue 11 = Sunday Dec 20,
  merged by Saturday night.

## Issue 11 (Dec 20, 2026)
- Nobody wrote Issue 11 before Sunday (no session ran Sat), so the 10 AM check sent nothing.
  Written Sun morning (#91, `issue-11-notes.md`), merged 10:56, Daniel ran sundaySend: SENT Dec 20.
  Archived in PR "Archive Issue 11". A scheduled reminder now fires each Saturday afternoon to
  write the next issue. Next: Issue 12 = Sunday Dec 27.

## Issue 12 missed (Dec 27, 2026)
- The Saturday routine (trig_011k6UUwpXy5LaQ4XUR7ByKZ, fresh session per run) wrote Issue 12 on Dec 26
  but could not push: fresh routine sessions have no write access to this repo. Nothing sent Dec 27.
  Fix Dec 28: that routine is disabled; trig_01K7rP6GssQD2RMX7GQNcuYR fires Saturdays 1:37 PM ET
  into THIS long-running session (which can push). Next issue = Issue 12, Sunday Jan 3, 2027.
- debates.json had stalled at #11 (Dec 22) while #12-#14 posted, so the homepage block hid itself.
  Updated to #14 Dec 28. The posting session must keep doing PLAYBOOK §7 after every debate.
- Onboarding tip now shows only on pages with story cards (it covered Share on story pages).

## Things to know
- Analytics: the Cloudflare Web Analytics beacon is on every page. Private
  dashboard: dash.cloudflare.com → Analytics & Logs → Web Analytics. Netlify
  Observability only keeps 24 hours on this plan. Real traffic was tiny
  (about 6 homepage views a day on Nov 7), so growth matters more than features.
- Domain: none yet. Instagram rejects netlify.app links in bios, so a custom
  domain is needed for the Instagram bio. When one is bought: set it as primary
  in Netlify, run `integrations/retarget-domain.py <domain> --apply`, also
  update `build-story-images.mjs` (.mjs is not in that script's file list),
  and regenerate the story cards and Reels (the old domain is printed on them).
- Member accounts (discussed Nov 7, not wanted yet): there are none; "Saved"
  lives in one browser's localStorage. When Daniel wants them, the agreed
  first version is email magic-link sign-in (no passwords) through a hosted
  auth service (Supabase, Clerk or Auth0 free tier; confirm Netlify's own
  options are still supported before using them), syncing saved stories and
  pillar preferences. Needs a privacy policy and account deletion; keys go in
  through request_credential, never chat. Comments would add moderation work.
  Advice given: wait until there are regular readers.
- Lighthouse (Nov 7): every page scored 97-100 performance, 100 accessibility
  and 100 SEO (search and 404 are noindex on purpose).
- Facts in posts and the newsletter must come from checked sources; the notes
  in `integrations/google-sheets/issue-07-draft.js` record what was verified.

## Home base (Nov 27, 2026)
- Handles are now @TheNewSocietyHQ on TikTok, Instagram, X and YouTube (old
  @newsociety22 / @newsociety1142 / @NewSociety11 are gone). YouTube links sit
  next to X everywhere; Code.gs SOCIALS has YouTube too (Daniel re-pastes it).
- "Tonight's debate" block on the homepage and /links (`debate.js`, styles at
  the end of styles.css). It reads `debates.json` from the `debates` branch on
  raw.githubusercontent.com (CSP connect-src allows it), falling back to the
  deployed /debates.json. The posting routine updates only that branch, so a
  new nightly debate or results never needs a deploy or a merge to main.
  Schema: {updated, latest:{series, pillar, title, question, vote, posted,
  links:{tiktok, instagram, youtube, x}}, results:[{series, title, summary}]}.
