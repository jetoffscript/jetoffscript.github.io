# Research Agent film — first complete sample

Local entry: http://127.0.0.1:62850/previews/research-film/
Auto-play entry: append ?autoplay=1. It waits for fonts and pauses in hidden tabs. Reduced-motion users start with a still and can explicitly play.

29-second, silent, seekable conceptual film. Opening question: why have users stopped purchasing? Materials are illustrative, not real research findings or a recording of the product interface.

- Motion 14.14.0 UMD is pinned and served locally from vendor/motion.js. MIT license included. No runtime CDN, build step or paid Motion+ components.
- film.mjs: one Motion sequence, responsive poses, player controls, chapter navigation, visibility pause, reduced-motion handling.
- film.css / index.html: homepage-aligned type/paper/green palette, document contents and spatial compositions.
- Official guidance read: https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md and motion-ai@14.2.0/content/skills/motion/SKILL.md, plus its JS/best-practices references. The Motion MCP is not connected; public Motion docs and self-contained skill guidance were used.
- Public API reference: https://motion.dev/docs/timeline-sequences and https://motion.dev/docs/animate.

Revision 2 (2026-11-18): the user's feedback redirects this sample toward graphical relationships. The page heading and narrative chapter headings are removed. Detailed sample copy is replaced with numbered questions/topics, visual profile traits, selection controls and a calendar. One initiating customer poses the opening question; four materials unfold from it. Persona criteria narrow a candidate pool and transfer into the questionnaire; response slips and checks mark screening; scheduling leads into a two-person conversation supported by the outline. No Agent avatar or actual Trooly interface is represented.

Verified revision 2 in Chromium: 1440×1000, 1159×795 and 390×844; actual play/pause, seeking, chapter jumps, end hold, replay, autoplay and reduced-motion opt-in. No failed resources, page exceptions or mobile horizontal overflow. Manually inspected keyframe screenshots in research/ryan-replica-verification/film-v2-*.png. JavaScript syntax and git whitespace checks pass.

previous/ stores the original three source files as a rollback reference (not an independently served preview).

The current homepage and other prototypes are not modified by this sample. The next six films await visual feedback on this first sample.
