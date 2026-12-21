# Color Book — CSS colour codes

All 148 CSS named colours, grouped by hue: **Reds, Oranges, Yellows, Greens, Cyans, Blues,
Purples, Pinks, Neutrals**. Every row has the colour patch, the name, and its **HEX**, **RGB** and
**HSL** code. Click a code and it is copied to your clipboard.

```
index.html    23 lines  the page: title, the intro paragraph, and where the list goes
styles.css   166 lines  the styling (dark by default)
app.js        38 lines  draws the list from colours.js, then copyText()
colours.js   169 lines  every colour as [name, hex, rgb, hsl], in its group
```

## Run it

Live: **https://alishayan0321.github.io/color-book/**

Double-click `index.html`. It needs no server, no build step and no network — the three files sit
next to it and the browser does the rest.

## Deploy

Netlify is connected to this repository: every push to main publishes the site.

etlify.toml tells Netlify there is nothing to build and that the repository root is the
published directory, so no build command is needed.

## Edit it

To add or fix a colour, edit **`colours.js`**. One line is one colour:

```js
["maroon", "#800000", "rgb(128, 0, 0)", "hsl(0, 100%, 25%)"],
```

Move that line into another group's list to change which group it appears in; the count next to
the group name is worked out from the list itself.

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
