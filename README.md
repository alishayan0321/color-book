# Color Book — every colour as a card

All 148 CSS named colours, one card each: a colour block, the name, and the **HEX**, **RGB** and
**HSL** codes — click a code and it is copied. The cards are grouped by hue:

**Reds 8 · Oranges 12 · Yellows 10 · Greens 20 · Blues 27 · Purples 19 · Pinks 6 · Browns 12 ·
Whites and Greys 34**

```
index.html    1,510 lines  the page: header with the tool bar, nine hue sections holding 148 cards, and the inline script
cards.css       349 lines  the card, the grid, the copy rows, the tool bar and the copied message
```

## Run it

Live: **https://alishayan0321.github.io/color-book/**

Or double-click `index.html` — no server, no build step, no network.

## What the cards do

- **148 cards, 9 hue families.** Each family is a `<section>` with its name and a live count in the
  heading. The colours run Reds → Oranges → Yellows → Greens → Blues → Purples → Pinks → Browns →
  Whites and Greys.
- **Search as you type.** The search box filters cards live by name, hex or rgb value — `sky` shows
  the three sky blues, `#00b` narrows to deepskyblue. Escape clears it.
- **Hue chips.** One chip per family plus `All 148`; a chip narrows the page to that family, and it
  combines with the search. The live counter reads e.g. `27 colours`, and the empty state says which
  search found nothing.
- **Copy visible HEX.** Copies `#rrggbb  name` lines for every card currently on screen, so a
  filtered set can be pasted straight into a stylesheet or notes.
- **One card, three codes.** Every card is painted with its own colour (`--c`), carries the keyword
  in monospace, and lists HEX, RGB and HSL. All three formats are click-to-copy.
- **Hover feedback.** Hovering a card lifts it slightly, shows a small hex chip on the swatch, and
  a `copy` hint beside the colour name. Hovering a code row highlights that row.
- **Copied flash.** Clicking a code copies the value through `navigator.clipboard.writeText()`,
  flashes the clicked row, and confirms with a toast — for example `copied #00bfff` — that fades
  after 1.4 seconds.
- **Graceful failure.** If the browser blocks clipboard access, the toast says
  `copy blocked — select the code and press Ctrl+C` so the value can still be copied by hand.
- **Keyboard and motion.** Code rows are focusable and show a visible focus ring; the lift and
  hover transitions are disabled under `prefers-reduced-motion`.
- **Responsive by construction.** The grid is `repeat(auto-fill, minmax(196px, 1fr))`, dropping to
  `150px` tracks under 600 px, so no media queries are needed for the desktop layout.

## Edit it

Every card lives directly in **`index.html`**. One card looks like this:

```html
<div class="card" style="--c:#800000">
  <div class="block" data-hex="#800000"></div>
  <div class="body">
    <div class="name">maroon</div>
    <div class="code" onclick="copyText(this)"><div class="k">HEX</div><div class="v">#800000</div></div>
    <div class="code" onclick="copyText(this)"><div class="k">RGB</div><div class="v">rgb(128, 0, 0)</div></div>
    <div class="code" onclick="copyText(this)"><div class="k">HSL</div><div class="v">hsl(0, 100%, 25%)</div></div>
  </div>
</div>
```

To add or fix a colour, edit its card (or move it to another family's section). To change what a
card looks like, edit the rules in **`cards.css`** — the colour tokens sit in the `:root` block at
the top. The search, chips and copy-visible behaviour all live in the inline `<script>` at the
bottom of `index.html`.

## Data note

The page has 148 cards but 139 distinct colours: `aqua`/`cyan`, `fuchsia`/`magenta` and the seven
`gray`/`grey` spellings are CSS aliases that share a hex value, and each appears as its own card
because each is its own CSS keyword.

## Credit

The 148 colour names and hex values come from
[bahamas10/css-color-names](https://github.com/bahamas10/css-color-names) by **Dave Eddy**, used
under the MIT licence:

> Copyright 2018 Dave Eddy <dave@daveeddy.com>
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
> associated documentation files (the "Software"), to deal in the Software without restriction,
> including without limitation the rights to use, copy, modify, merge, publish, distribute,
> sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or
> substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
> NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
> NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
> DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
