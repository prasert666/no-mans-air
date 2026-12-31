# No Man’s Air — 1917

A 27.5-second first-person horror short built with Three.js. Rain blurs your gas mask. A shell tears open the trench wall. Then the yellow gas rolls in, and the only way out is back.

![Shellfire lighting a flooded trench through rain-streaked gas mask lenses](preview.jpg)

## Play

Github - https://prasert666.github.io/no-mans-air/ 

Download the repo, open `index.html` in Chrome, and press **Run**. The camera moves automatically. Everything runs offline, including the synthesized sound.

**Warning** — Flashing lights, camera shake, and sudden loud sounds. Start at low volume.

## Four prompts, one trench

1. Run through a WWI trench under fire as yellow gas approaches.
2. Fog the lenses, wipe them clean, and bring down a tree with a direct hit.
3. Collapse a wall, fall in the mud, get up, and try to run back.
4. Use a helmet reference to soften the edges and add blue shadows and film grain.

The creator directed the scene and supplied the visual reference. OpenAI Codex wrote the JavaScript, shaders, and procedural audio, then tested the demo in Chrome.

**Build log** — Four rounds took about 8 min 45 sec of active Codex time over 31 min 45 sec elapsed. The session recorded 1,766,513 tokens across those rounds, including 1,708,202 cached input, 42,313 uncached input, and 15,998 output tokens.

## Rebuild

Edit `main.js` or `page.html`, then run `sh build.sh` with Node.js and npm installed. The script uses esbuild to regenerate `index.html`. [Three.js r170](THREE-LICENSE.txt) is bundled locally.
