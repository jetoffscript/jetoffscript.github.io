# Project film previews

Entry: http://127.0.0.1:62850/previews/project-films/

Seven films: the approved question-to-materials film plus six new graphical narratives. New scenes last 26–31 seconds; seekable local Motion sequences, not GIF/video encodes. The homepage has not been changed by this work.

- `index.html`, `catalog.mjs`: seven-film gallery and navigation.
- `player.html`, `player.mjs`: shared player, chapter seeking, keyboard, fullscreen, visibility pause, reduced-motion opt-in.
- `timeline.mjs`: small sequence-composition helpers.
- `art.mjs`: editable SVG/doc/game primitives; the MOBA lobby is original schematic artwork.
- `scenes/`: structured editing, paired-state replay, observation pruning, agent orchestration, execution feedback, conditional Playbook reuse.
- `films.css`: shared palette/type and responsive scenes.
- `thumbnails/`: actual browser keyframes.

Motion 14.14.0 and MIT license are served from the sibling research-film/vendor directory. No new runtime dependency, CDN, build or paid Motion+ component.

Verification (2026-11-18): six films passed Chromium real play/pause, chapter rendering, backward seek, final hold, mobile containment, no page/resource errors. Shared controls passed keyboard, autoplay, fullscreen time preservation, replay/reduced-motion behavior and navigation. Independent review found no important issues; responsive breakpoint mismatch fixed. Keyframe images are in research/ryan-replica-verification/series/.

Detail pass (2026-11-18): tightened desktop and portrait framing; refined per-scene spacing, active-goal feedback, click compression, snapshot layout and Playbook scale. Fixed the outline update selector (header was the first child), replaced the overlapping condition-value layer with an in-place rewrite, and animated question/outline erasure and redraw. Missing animation targets now throw instead of silently skipping. Reduced excess final-frame holds. All seven full uninterrupted playbacks passed; six-scene forward/backward seek checks and mobile keyframes passed again. Targeted condition/outline regression checks and shared player controls passed.
