# Color Book — every colour as a card

All 148 CSS named colours, one card each: a colour block, the name, and the **HEX**, **RGB** and
**HSL** codes — click a code and it is copied. The cards are grouped by hue:

**Reds 8 · Oranges 12 · Yellows 10 · Greens 20 · Blues 27 · Purples 19 · Pinks 6 · Browns 12 ·
Whites and Greys 34**

```
index.html    20 lines  the page: a title, one line of instructions, and an empty box
cards.js      59 lines  two loops build every card from the data, and copyText() copies a code
cards.css     18 lines  the card, the grid and the copied message
colours.js   169 lines  every colour as [name, hex, rgb, hsl], in its group
```

## Run it

Live: **https://alishayan0321.github.io/color-book/**

Or double-click `index.html` — no server, no build step, no network.

## Edit it

To add or fix a colour, edit **`colours.js`**. One line is one colour:

```js
["maroon", "#800000", "rgb(128, 0, 0)", "hsl(0, 100%, 25%)"],
```

Move that line into another group's list to change which group it appears in — the count in the
group heading is worked out from the list itself, so nothing else needs editing.

To change what a card looks like, edit the HTML template inside `cards.js` (the block between the
backticks) or the rules in `cards.css`.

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
