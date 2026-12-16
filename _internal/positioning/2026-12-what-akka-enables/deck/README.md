# Your roadmap, accelerated: the executive deck

The 21 slides of `../storyboard.md`, built on the keynote engine in
`website/demo/talk/lib` and `website/demo/mock/lib`, which `index.html` loads by relative path. Internal: it names
customers.

- `slides/index.js` sets the parts and the slide order; each file in `slides/` is one slide.
- Each slide is one picture that builds to its final frame and stays there. Nothing shown during a slide leaves it,
  and a slide never changes to a different view.

## Present

- Open `index.html` from disk in Edge and press **F** for full screen.
- For the presenter view, open `index.html?presenter=1` in a second Edge window. It follows the show and shows this
  click's talk track, the next one, the clock and the time per part.
- Each slide plays all its animations on entry, holding briefly at each step. Right, PageDown, Space or a click moves
  to the next slide; a click while a slide is still playing finishes it. Left goes back one slide.
- `index.html?clicks=1` advances one animation per click instead; Left then goes back one step.
- Animations play twice as fast as the talk track's timing, and a slide settles a few seconds after it opens.
  `index.html?speed=3` plays them three times faster; `speed=1` plays them at the pace of the talk track.
- Ctrl+Enter opens the panel on the right: the whole slide's talk track, with the paragraph for the current step lit,
  the next slide, and the contents, where a click jumps to any slide.
- Home and End go to the first and last slide. A slide number then Enter jumps there. B blanks the screen. G or the
  mouse at the bottom edge shows the slide strip.

## Design

- Each slide draws its own subject directly: one picture that builds and settles. No picture runs from slide to slide.
- `lib/world.js` is used only by slide 2 while its redesign is pending.
- `lib/ix.js` draws the road of slides 3 and 16 and sets their shared wording.

## Check the frames

`node website/demo/talk/render/render.mjs --deck=_internal/positioning/2026-12-what-akka-enables/deck --no-pdf`
writes every hold to `review/` with `review/contact.png`. Add `--mid` and `--trans` for frames inside moves and
dissolves.
