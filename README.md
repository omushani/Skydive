# Jalsa Party · Daily Reel

Use Node 22. No dependencies. Run node test.js, node daily-test.js and node online-test.js. Launch with node server.js and open http://127.0.0.1:3000 in two independent windows. Choose Daily Reel for 30 rounds or use the shorter options. Jalsa.html also opens offline with pass-and-play.

Built-in questions rotate at midnight India time. Sources are linked on reveal. Editorial set reviewed 24 December 2026. To revise it edit engine.js, then replace its embedded copy in Jalsa.html. Keep both identical.

The server queries Wikidata for English and Telugu films from the last 365 days for Telugu and 60 days for English with exact publication dates and referenced director statements. The freshest available subset favours Telugu films. A listing is not proof of local release. Questions on recent credits may change as the public data changes. Request /daily to see status, last check and titles. Data lives in memory. Checks happen when requested every six hours, on day change, or after a server restart. Failures retry on demand after 15 minutes and cached data expires after 24 hours. The free service can sleep. Active rooms end on restart. No credentials, database, scheduler or persistent disk needed.

Before publishing verify /daily from an internet-connected environment. Check a returned film link and compare the question with its credit. If empty or unavailable the 30 built-in rounds still work. Keep the current Render service and manual deployment setting. Replacing files or redeploying requires separate approval.

## Release review

The query omits costly negative joins. The parser rejects mixed director credits and matching titles on different items, takes the earliest returned date per film in the window and prioritises Telugu. A listing can include a festival screening or a regional re-release. No original-release claim is made. Up to 500 records are considered. A server request times out after 25 seconds. A room waits up to four seconds and then locks a cached or built-in deck while the feed request finishes. Article links appear after the reveal.

The included daily test replays 12 transcribed rows from the Wikidata table. Run node live-test.js separately in a network-enabled environment for a fresh end-to-end check. It exits unsuccessfully when the feed is unavailable or has no matching records. Keep node test.js as the Render build command and node server.js as its start command. No packages or environment credentials required.

## Upgrade the existing free service only

Review the extracted files and run node test.js, node daily-test.js and node online-test.js. On a network with public DNS, run node live-test.js. This check requires at least one Telugu question from the live feed in a complete two-player match. Use node server.js to check the UI at 320, 390 and 1366 px. A successful feed can legitimately be empty or English-only. The app identifies that state and keeps its built-in Telugu rounds.

After approval, compare main with 5e93ceab4bd1b955d3a368b9942f84826dd64ac8. Review intervening changes if different. Upload the extracted project files to the root of omushani/Skydive on main, leaving render.yaml unchanged. Keep the existing free jalsa-party service, manual deploy, node test.js build, node server.js start and / health check. Do not create a Blueprint or an additional service. Wait until active games finish. Use Manual Deploy > Deploy latest commit on jalsa-party, verify the new commit and test /daily plus a fresh 30-round room. A restart clears rooms. If needed, redeploy the previous good commit.

