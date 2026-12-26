# Tal Attack Academy v1.0
A standalone React PWA for training attacking chess, inspired by the nine chapters of *Attack with Mikhail Tal*, by Mikhail Tal and Iakov Damsky. The lessons are original interpretations, not a reproduction of the text or its exercise collection.

## Features
- Nine thematic modules with printed-page pointers, concepts, attacking checks and transfer tasks.
- 27 drills: 18 historical multi-move decision exercises and 9 original concept questions.
- 15 historical Tal game scores, move replay, critical moments and PGN download.
- Full legal-move chessboard (chess.js), drag/drop or tap, promotion, FEN and PGN loading, alternate lines and Stockfish 19 lite (depth 12/16/19).
- Daily targets, eight-week plan, spaced repetition, local training notes, three boards, dark/light theme, JSON backup/restore.
- Offline asset cache and installable manifest. Runs under GitHub Pages subpaths.

Historical drills compare a chosen move to the game's recorded move, not to an engine's best move. Other legal moves can be explored with Stockfish; a mismatch isn't a proof of error. Hints/reveals are tracked as review-worthy. The book's 36 numbered exercises are not copied into this app.

## Development
Requires Node.js 24 (or a compatible Node.js version for Vite 8). 
```
npm ci
npm test
npm run dev -- --host 127.0.0.1
npm run build
npm run preview -- --host 127.0.0.1
```
Service worker registers in production only.

## Publish on GitHub Pages
**Recommended, ready-built ZIP:** extract contents (index.html, assets, engine, pieces, manifest, sw.js, icons, .nojekyll) to your repository root on main. Settings → Pages → Deploy from a branch → main / (root) → Save. No Actions build necessary. Do not upload the ZIP itself.
**Source ZIP:** extract source files to root, push to main, Settings → Pages → Source: GitHub Actions. The included workflow builds and deploys automatically. Alternatively build locally and copy dist contents into the root of a separate deployment branch or repository.

Once installed via Chrome's Install app / Add to Home screen menu, the app should run offline after the initial cache completes. Progress is local to the browser origin/device; there is no sync or account. Export JSON before clearing data or changing host.
 
## Attribution
- Historical game source URLs are visible per game; the scores came from the user's previously curated 15-game collection.
- Original text was used as reference for the educational curriculum, not embedded in the app.
- chess.js: BSD-2-Clause; React: MIT. Stockfish JS 19 lite: GPL-3.0; see public/engine/COPYING.txt and SOURCE.txt.
- Cburnett artwork: Colin M. L. Burnett, GPL-2.0-or-later; see public/pieces/NOTICE.txt and LICENSE.txt.
