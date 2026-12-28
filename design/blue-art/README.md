Sources of the pictures on the home page. The finished files are in `public/blue/`.

- `objects.html`: the 3D objects (three.js). Needs `npm i three@0.170` in a copy of this folder, and an `out/` folder, then `./run.sh objects.html`.
- `screens.html`: the invented app screens. Needs `outfit.woff2` (Google Fonts) and a `scr/` folder, then `./shots.sh`.
- `node crop.mjs <project>/public/blue` turns both into small web pictures.

Work in a copy outside the project, so nothing extra lands in it.
