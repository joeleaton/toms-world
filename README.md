# Tom's World

By Joel Eaton. Music: "Anchoress" by Dying Tides.

A tiny retro choose-your-own-adventure about Tom: gamer, runner, dad, creative director. Not Moby.

Plain static HTML/CSS/JS with no build step. Open `index.html` (or serve the folder) and it runs.

## Put it online

**GitHub Pages:** in the repo go to *Settings → Pages*, set *Source* to "Deploy from a branch", pick the branch and `/ (root)`, then save. It goes live at `https://<user>.github.io/toms-world/` within a minute or two.

**Netlify:** drag this folder onto <https://app.netlify.com/drop>, or connect the repo with no build command and publish directory `/`.

## Make it yours

- `js/story.js`: all the story text, choices and endings. The gift message is the `GIFT` line at the top.
- `js/sprites.js`: pixel art. `PAL` holds the colours (Jack's hair is `h`, Tom's flannel is `R`/`N`/`r`).
- `js/scenes.js`: the backgrounds (bedroom, kitchen, hallway, Brighton seafront, bus, studio, nativity, living room).

Found endings are saved in the player's browser. The first ending ever reached plays "Anchoress" by Dying Tides (`music/ending.mp3`); later endings play a short jingle, with a button to play the song again.
