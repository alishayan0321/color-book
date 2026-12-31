# Color Book — every colour as a card

**Last updated: 31 December 2026.**

All 148 CSS named colours, one card each: a colour block, the name, and the **HEX**, **RGB** and
**HSL** codes — click a code and it is copied. The cards are grouped by hue:

**Reds 8 · Oranges 12 · Yellows 10 · Greens 20 · Blues 27 · Purples 19 · Pinks 6 · Browns 12 ·
Whites and Greys 34**

```
index.html     1.3 KB   the page shell: header, tool bar, an empty <main> and <div id="toast">
cards.css      6.9 KB   the card, the grid, the copy rows, the tool bar and the copied message
app.js        16.8 KB   the colour data and every behaviour — loops build the whole page
```

## Run it

Live: **https://alishayan0321.github.io/color-book/**

Or double-click `index.html` — no server, no build step, no network, no libraries.

## Nothing is hard-coded in the HTML

There is not a single colour card, tag or section written by hand in `index.html`. The page is an
empty shell; `app.js` owns all 148 colours as plain data and builds every element in loops:

- **`FAMILIES`** — an array of nine objects, each with a `name` and a `colours` array of
  `[name, hex, rgb, hsl]` rows. One row is one colour.
- **`build()`** — loops `FAMILIES`, then each family's `colours`, creating every `<section>`, `<h2>`
  (with its count), `.grid`, `.card`, `.block`, `.name` and the three `.code` rows with
  `document.createElement`. Nothing is injected as HTML.
- **`tools()`** — loops the family names to create the hue chips, then filters the cards by name,
  hex or rgb as you type, and combines that with the active chip.

Change one row in `FAMILIES` and the card, its swatch, its three codes and the family count all
follow — there is no markup to edit.

## What the cards do

- **148 cards, 9 hue families.** Each family heading shows a live count.
- **Search as you type.** The search box filters cards live by name, hex or rgb value — `sky` shows
  the three sky blues, `#00b` narrows to deepskyblue. Escape clears it.
- **Hue chips.** One chip per family plus `All 148`; a chip narrows the page to that family, and it
  combines with the search. The live counter reads e.g. `27 colours`, and the empty state says which
  search found nothing.
- **Copy visible HEX.** Copies `#rrggbb  name` lines for every card currently on screen.
- **One card, three codes.** Every card is painted with its own colour (`--c`) and lists HEX, RGB
  and HSL. All three formats are click-to-copy, by mouse or with Enter/Space on the focused row.
- **Hover feedback.** Hovering a card lifts it slightly, shows a small hex chip on the swatch, and
  a `copy` hint beside the colour name. Hovering a code row highlights that row.
- **Copied flash.** Clicking a code copies the value through `navigator.clipboard.writeText()`,
  flashes the clicked row, and confirms with a toast — for example `copied #00bfff` — that fades
  after 1.4 seconds.
- **Graceful failure.** If the browser blocks clipboard access, the toast says
  `copy blocked — select the code and press Ctrl+C` so the value can still be copied by hand.
- **Keyboard and motion.** Code rows are focusable and show a visible focus ring; transitions are
  disabled under `prefers-reduced-motion`.
- **Responsive by construction.** The grid is `repeat(auto-fill, minmax(196px, 1fr))`, dropping to
  `150px` tracks under 600 px, so no media queries are needed for the desktop layout.

## Edit it

Every colour lives in **`app.js`**, in the `FAMILIES` array near the top. One row looks like this:

```js
["maroon", "#800000", "rgb(128, 0, 0)", "hsl(0, 100%, 25%)"],
```

Move that row into another family's `colours` list to change which group it appears in — the count
in the heading is `family.colours.length`, so nothing else needs editing. To change what a card
looks like, edit the rules in **`cards.css`**; the colour tokens sit in the `:root` block at the top.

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
