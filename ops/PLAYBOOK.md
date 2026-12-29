# NewSociety playbook additions (Danny approved Nov 27)

## 1. Results cards (close the loop)
- THRESHOLD (Nov 27, Danny approved): only post a results card when the debate(s) it covers have 10+ real votes combined. Below that, skip the card and just reply under the vote comment to the people who did vote (e.g. 'You called it 🐻'). Log the counts in data/hq/insights.
- Every debate gets a results card the NEXT day (midday round), or tonight 6:13 for Thursday's Bears + Knicks votes.
- Tally real votes only: YouTube comments, TikTok comments, IG poll results (Business Suite / reel insights) and IG comments, X replies. Ignore our own comments.
- Card via anim.cjs: label "RESULTS · <SERIES> #N", headline "You voted:<br><em><winner> takes it.</em>", one row per option: [option, "<n> votes across TikTok, IG, YouTube", "<pct>%"]. If total votes < 20, show the raw counts as the value ("3 VOTES") instead of %, never inflate. q: "Agree? Tonight's debate drops at 6 👇" (or the next real post time). foot: the original debate title.
- Post to TikTok (Studio) + YouTube Short (Cop or Drop/Sports/Anime playlist to match) + IG Story if Business Suite allows it (else skip IG). Not an extra X post.
- Also reply under our pinned/first vote comment on the original post: "Results: <winner> <n>–<n>. Thanks for voting 🗳️"
- Multiple debates the same day → one combined results card (one row per debate: debate name, winner, value).

## 2. Series numbering (feels like a show)
Current counters (increment after each post):
- Nightly Debate: #1 = Knicks–Heat (posted Nov 28 AM). #2 = Macy's 100th parade (Nov 28 ~10:50 AM, Bluey vs Hello Kitty). #3 = CFP rankings Dec 1 (IG Reel via Windsor Thu Dec 3 ~8:15 AM; Giants/Jets Sun finals never posted, Chrome was down). #4 = Knicks skid (Dec 3). #5 = Chiefs 17 Rams 10 TNF (posted Fri Dec 4 ~7:30 AM, all 4 platforms). #6 = Big Ten title, Indiana 31 UCLA 21 (IG Reel via Windsor ~12:15 AM Dec 6; TikTok, YouTube, X posted ~9:35 AM Dec 6 with Richard 94 fixed; IG Reel deleted and reposted with 94 at 9:57 AM as DgnHwK2FEyI, Danny OK). #7 = CFP bracket set (Dec 6, 2:20 PM; TikTok, IG, YT; no X, Sunday X used). #8 = NBA Cup final four (Dec 7, 9:05 PM; TikTok 7716745082962988302, IG Dgq3tldJUGs, YT 9aUVgV0YI2k, X 2130119430617341987). #9 = Celtics win the NBA Cup, contender or December trophy (Dec 12, 11 AM; TikTok 7718435389471509773, IG Dg2mXMeDYal, YT VsMfle2KLxI, X 2131770046779195515). #10 = Avengers: Doomsday critics 40% vs fans 84% (Dec 19, ~7:20 AM TikTok 7720988850063002893, YT GH_0-1Dv_k4, X 2134308056473477318 ~10:20 AM, IG Reel DhIo4CAgYRW via Windsor; Danny asked, lean: the fans are right). #11 = Cavs 107, Knicks 100, panic or patience (Dec 22; TikTok 7722137672872905998, IG DhQNKbJyX5j via Windsor, YT e2mCFo7ESIU pinned vote, X 2135511931117355202). #12 = Christmas Day, Spurs (26-6) at Knicks (15-15), can New York stop Wemby? (Dec 25; IG DhX4-M7hGjI via Windsor ~8:30 AM, TikTok 7723282723825126670 + X ~11:45 AM; YT wrqzRkzIJCM published Dec 26 after Danny verified, pinned final-score comment). Final: Spurs 93, Knicks 91. #13 = Knicks (15-16, lost 4) vs Nets (12-19), snap the skid? (Dec 27 ~10:30 AM; X 2137204477224689905, TikTok 7724001498224528653, IG Reel 18125299177940975 via Windsor, YT zF53QGlZluo pinned vote; vote comments on all 4). Final: Knicks 115, Nets 106 (skid snapped, 16-16); 0 audience votes. #14 = Giants (8-5-1) at Lions (11-3), MNF, can Big Blue steal one? (Dec 28 ~9:30-10:30 AM; X 2137547646231556544, IG Reel 18122163758136217 via Windsor, TikTok 7724360924785626381, YT fnWy_Ao6RpI published ~4:30 PM after Chrome came back (was stuck as a draft); vote comments on all 4, YT pinned). Final: Lions 17, Giants 10 (Gibbs 2 TDs). Lions recap on X + IG ~12:05 AM after Chrome came back; TikTok skipped (outside-comment pause). 0 audience votes. Next = #15. Pop culture (unnumbered) Dec 28 ~6 PM: HBO Harry Potter record, show vs movies (📺/🎬). IG Reel 18046062917892876 via Windsor, TikTok 7724495381098138894, YT 0oLFBJzZpv0 (Pop Culture Debates, vote pinned). X 2137939703202742764 posted Dec 29 ~10:50 AM (Dec 29 X original slot) + vote reply. Facts: 46.8M ep 1 / 43.1M ep 2 / HotD 28.8M old record (Variety, Deadline, THR).
- FALLBACK when Chrome is down: IG posts/comments work through Windsor (connector instagram, account 17841445215625868): host the mp4 on the repo's `social-media` branch (raw.githubusercontent.com URL), then create_video_post + create_comment. No poll or music that way. Sports finals, CFP, pop culture nightly.
- Game Day pick'em: Army-Navy, Navy favored with worse record (Dec 12, ~2:15 PM; TikTok 7718497424863513870, IG Dg3B9f_kVDw with Seven Nation Army cover + Army/Navy poll, YT UsiiaUeOSME; X held, second X original of the day).
- Cop or Drop: #1 = Bred 4s (Nov 27). #2 = AJ10 "Sacramento" (Dec 5). #3 = Zendaya in Berlin, Mugler vs Givenchy (Dec 6). Next = #4.
- Anime Debate: #1 = Rock Lee (Nov 27). #2 = Black Clover vs Overgeared, "anime of the fall?" (Nov 29 ~12 PM, Danny asked). #3 = "Best anime ending ever?" Lelouch birthday (Dec 5). #4 = This week in anime (Dec 6). #5 = Super Saiyan Blue vs Lucifero (Dec 6, 4:30 PM; TikTok 7716304451560017165, IG Dgn0C9OCM0L, YT NO4aBqwfSrY; no X). #6 = Best anime opening ever? Unravel / Guren no Yumiya / Again / Silhouette (Dec 21 ~8:30 PM; TikTok 7721920137187609869, IG DhOxgjVNkAK via Windsor, YT hqCNEVV0wcc pinned vote, X 2135188907549683889 = Mon X post). Next = #7.
- Tunnel Fit: Monday Nov 30 = #1.
- Results cards reuse the debate's number.
Usage: card label starts with "<SERIES> #N · ..." (e.g. "NIGHTLY DEBATE #1 · NBA · KNICKS"). TikTok/IG caption starts "<Series> #N:". YouTube title ends "| <Series> #N #Shorts" when it fits under 100 chars; always first line of description. Log the number in the tracker Post column.

## 3. First-comment push on big posts
- Goal: our comment is in the first handful on big posts so it's what people see.
- Best windows: right after NY/NJ finals (team + @bleacherreport/@nba/@houseofhighlights/@nfl post finals within minutes), and drop-time posts (@sneakernews, @crunchyroll).
- In fast-final runs: as soon as the game is final, FIRST leave 1–2 IG comments on the team's / B/R's final-score post if it's under 15 min old, THEN build our post.
- In the midday round: refresh the big pages and prefer posts under 15 minutes old.
- TARGETING (Dec 3 result): prefer posts with FEWER than ~20 comments. Variety (6 comments) got us 41 likes and Billboard (0 comments, first) 9 likes + a reply; giant posts (NFL, Crunchyroll) got 0. Agree-with-the-take or quote-the-caption lines worked best.
- Still fact-safe and match the post's wording. Witty, not bait: no insults, no engagement-bait spam (gets hidden/reported). Cap stays ~3 IG comments per round so IG doesn't rate-limit the account.

## 4. Voice hook — ON HOLD (Danny, Nov 27 2pm): NO AI voiceovers. Danny will record his own later. Do not run voice.sh.
## 4b. Music vibe (Danny, Nov 27): the Blue Bird (Ikimonogakari) track on the Rock Lee IG Reel is "the exact vibe" BECAUSE it matches the pillar (Danny: "blue bird and rock lee go together"). Rule: the song must belong to the post's world, the same way. Anime → that show's iconic opening (Naruto → Blue Bird, etc.) or another famous anime OP; NBA/NFL/NY-NJ sports → a NY/stadium anthem or the hip-hop that team's fans know (e.g. Knicks → NY rap classic); sneakers/fashion → hip-hop tied to the drop/culture; music posts → the artist's own song; pop culture/movies → the film/show's theme. Never a random trending track that doesn't fit. On IG Reels pick a fitting popular track from the Business Suite audio search every time. TikTok Studio web and YouTube Studio can't add licensed songs; never bake copyrighted songs into the mp4 ourselves.
## (old voice notes, kept for when Danny records his own)
- Every new debate post and results card: after rendering with anim.cjs, run `./voice.sh <render>.mp4 "<hook line>" <render>-v.mp4` in this folder and post the -v.mp4 everywhere (TikTok, IG Reel, YouTube).
- Hook line: casual, spoken, ≤ ~4 s, with a pause. Pattern: "Alright, <fans>... settle this one. <topic>. Which is it?" e.g. "Alright, Knicks fans... settle this one. Real deal or soft schedule?" Facts in the hook must match the card exactly; no numbers unless verified.
- TikTok: turn on the "AI-generated content" toggle (in "Show more" settings) for voiced posts.
- IG Reel: keep the music track low under the voice if Business Suite offers a volume slider; if not, skip music on voiced reels.

## 5. Handles (Nov 27): @TheNewSocietyHQ on TikTok, IG, X, YouTube (old @newsociety22/@newsociety1142/@NewSociety1142/@NewSociety11 are gone). TikTok username locked until ~Dec 27.

## 6. Tracker = NewSociety HQ dashboard (Nov 27). The old Claude Sheets tracker is retired (kept as an archive, don't write to it).
Write rows with the ArtifactData tool, url https://claude.ai/artifact/U55DU2oGtcK3xYrzuKyEEJ (read the doc first and pass if_version when updating an existing one):
- data/hq/growth — doc_id = YYYY-MM-DD (one per day, midday round): {date:"YYYY-MM-DD", tiktok, ig, x, yt (followers/subscribers), ttViews (TikTok 7-day video views), ttProfile (TikTok 7-day profile views), ytViews (YouTube 7-day views)}. Numbers only; null if not checked. Never guess.
- data/hq/posts — doc_id = YYYY-MM-DD-NN (posted date + 2-digit sequence, next free): {post (short title, include series # e.g. "Nightly Debate #1: Knicks–Heat"), posted:"YYYY-MM-DD", views, likes (TikTok), status: one of Climbing|Steady|Flat|Stuck|In review, notes (platforms, time, poll, X used or not)}. Update views/likes on recent posts in the midday round.
- data/hq/wins — doc_id = YYYY-MM-DD-NN: {date, platform, account, pillar, comment (gist), tone} for our comments that took off (note "first-comment push" in tone if so).
- data/hq/insights — doc_id = YYYY-MM-DD-NN: {date, platform, finding, action}.
Site signups and deploy status load live from Netlify on the dashboard; nothing to write.

## 7. Website "Tonight's debate" (PR #71, live once Danny merges + deploys)
**EVERY debate, every time (Dec 28):** right after posting, update debates.json on the `debates` branch (latest = this debate, posted = today ET). #12-#14 were skipped, so the website box went stale on Dec 22 and hid itself. Instagram link: use the reel's shortcode URL when known; for Windsor posts (numeric media id) use https://www.instagram.com/thenewsocietyhq/.
After every new debate post AND every results card, update debates.json on the `debates` branch of DGibbs1142/newsociety-site (clone at /home/claude/newsociety-site; `git fetch origin debates && git checkout debates`, edit, commit with the session attribution lines, `git push origin debates`). Never touch main for this and never deploy for it.
- latest = {series:"Nightly Debate #N", pillar, title, question, vote:"Drop a 🔥 or 🧊 in the comments", posted:"YYYY-MM-DD", links:{tiktok, instagram, youtube, x}} with the real post URLs (https only).
- results = newest first, max 5: {series, title, summary:"Bears 4–1"} — same honest raw counts as the results card.

## 8. X daily post: decide at POSTING time, by the date it actually goes out (ET). A prompt that says "skip X" was written for a specific day; if the post slips past midnight, check whether that new day's one X post is still unused and use it.

## 9. Question-first hook (Danny approved Dec 3, from the weekly review)
anim.cjs now opens every card with the debate question in huge type for ~1.2s (label above it), then the usual card plays (video is ~9.2s). It defaults to q's text up to the first "?"; set cfg.hook to a custom short line (≤ ~4 words reads best, e.g. "WHO WINS IT ALL?") or hook:false to turn it off (use false for results cards if the question reads oddly). Old template saved as anim.v1.cjs. Goal: cut the 59-82% three-second skip rate; compare skip rate and avg watch in next Sunday's review. IG cover: thumb_offset ~7500 (final card), not the hook frame.

## 10. Sunday-email CTA in every caption (Danny approved Dec 20)
Why: the newsletter has no outside subscribers (Netlify: 3 signups since Sept, all Danny's own). Every post points people at the Sunday email. Applies to debates, results cards and news Reels.
- TikTok: last line of the caption is "Get the 5 stories that mattered, every Sunday: link in bio." (the bio links /links).
- YouTube Shorts: last line of the description is "Get the 5 stories that mattered, every Sunday: https://newsociety.netlify.app/links".
- Instagram: the bio can't link netlify.app yet (needs a custom domain), so the last line is "Get the 5 stories that mattered, every Sunday: newsociety.netlify.app/links". Switch to "link in bio" once a custom domain is in the bio.
- X: add "Sunday email: newsociety.netlify.app/links" only if it fits; never cut the question to make room.
- The pinned vote comment stays the vote line; no CTA there.
- Track it: in the weekly review, note the Netlify "newsletter" form submission_count (Netlify MCP get-forms-for-project; 3 on Dec 20).

## 11. Posting guards (Dec 21)
- X reply: wait in a loop until `[data-testid=tweetTextarea_0]` exists and has focus BEFORE typing. If it isn't there, typed text fires X keyboard shortcuts (n opens a new post, l/t/b/u act on posts). Before clicking Reply, check the draft's innerText.trim() === the exact intended text; never "fix" a draft with ctrl+a Delete. Reload the page and retype instead.
- TikTok comments: always open a fresh tab, click the Comments button, hook `/comment/publish/`, type, click Post, and confirm "Comment sent successfully". Status 7 on send means pending review; it flipped to 1 (visible) within a few minutes on Dec 21. Status 2 likely means limited visibility. Dec 28: two comments in a row came back status 2 (our #14 vote comment visible only to us; the @crunchyroll Robin/Saul comment missing from the public list). Pause outside TikTok comments for a day and recheck before resuming.
- YouTube Studio: after #done-button, confirm the share dialog says "Video published". If a "still checking your content" popup appears, the video stays private: click Got it, wait for "Checks complete", then click Publish again.
- Chrome file_upload now needs an origin argument: the page origin, e.g. https://www.tiktok.com, https://studio.youtube.com, https://x.com.
