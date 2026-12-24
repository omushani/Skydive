# Jalsa! • Telugu cinema and party games

## Play immediately
Open Jalsa.html in a modern browser. Choose Pass & play, enter 2–12 different names and select 3, 5 or 10 rounds. Tap a game card to preselect it. Pass the device when prompted. On a bus, load the game before the signal drops and leave the tab open. The file has no remote assets. Refreshing ends an offline game.

## Try rooms on your computer
With Node.js 22 available, run `node server.js` in the extracted folder. Open http://127.0.0.1:3000 in one tab and choose Play online. Create a room. Open the invitation in a separate private window, enter another nickname, then start from the host tab. This address is local to the computer. Stop with Ctrl+C. No package installation or accounts are needed to run locally.

## Host later on Render
1. Put the extracted files directly at the root of a new GitHub repository. Keep Jalsa.html beside server.js. Upload the files themselves, not the ZIP.
2. When ready to publish, connect the repository to a new Render Web Service. Choose Node and the Free instance. For build command use `node test.js` and for start command use `node server.js`. The included render.yaml provides the same settings for a Blueprint. Use one instance. There are no database credentials or API keys.
3. Once deployed, open the HTTPS service URL. Select Play online, enter your name and copy the invite link. Friends can open the link or use Join room with the six-character code. Anyone with the code can enter the lobby. Share with trusted friends. Friends on different networks need internet access.
4. Keep the host tab open. Start after everyone joins. Players can refresh the same tab to reconnect. Wait for all picks or use End round early to skip missing players. After the match, choose another game to return to the lobby and remove absent players. Tap the logo to leave. The host leaving closes the room.

Free service limits apply. See https://render.com/docs/free. A cold start can take about a minute. Rooms live in server memory and disappear on restart, sleep or after an hour without requests. No permanent scores. A static-only host supports only shared-device play.

## Tests and source
Run `node test.js` and `node online-test.js`. The latter uses a temporary loopback HTTP server with two simulated clients and needs local connections enabled. The screens are tested with a minimal simulated DOM. Before inviting a group, try an actual phone and a second network. No deployment is performed by tests.

The game engine and question bank are in engine.js. The same source is embedded in Jalsa.html for offline use. If editing the engine, copy the revised source into the first script section through the module.exports line, replacing the old engine. Run both tests afterward.
