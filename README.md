# Color Book — CSS colour codes

All 148 CSS named colours, grouped by hue: **Reds, Oranges, Yellows, Greens, Cyans, Blues,
Purples, Pinks, Neutrals**. Every row has the colour patch, the name, and its **HEX**, **RGB** and
**HSL** code. Click a code and it is copied to your clipboard.

```
index.html    23 lines  the page: title, the intro paragraph, and where the list goes
colours.js   169 lines  every colour as [name, hex, rgb, hsl], nine groups
app.js        39 lines  draws the list from colours.js, then copyText()
styles.css   211 lines  the styling (dark by default)
sources/                the upstream colour list (MIT)
tests/                  serve.mjs (tiny server) and verify.mjs (the checks)
```

## Run it

```
node tests/serve.mjs 8126      # http://127.0.0.1:8126
```

Opening `index.html` straight from disk works too — nothing is downloaded.

## Edit it

To add or fix a colour, edit **`colours.js`**. One line is one colour:

```js
["maroon", "#800000", "rgb(128, 0, 0)", "hsl(0, 100%, 25%)"],
```

Move that line into another group's array to change which group it appears in, and change the
number after the label in the same array header to keep the count honest. Nothing is generated:
`index.html` and `colours.js` are the source.

## Check it

```
node tests/verify.mjs
```

Headless Chrome: 33 checks — the nine groups and their counts, three codes per row, the sample
values, clipboard copy, no console errors, and no sideways scroll on a phone.
Screenshots land in `screenshots/`, which git ignores.

## Credit

Colour names and hex values come from
[bahamas10/css-color-names](https://github.com/bahamas10/css-color-names) by **Dave Eddy**, used
under the MIT licence; the upstream JSON, README and LICENSE sit in `sources/css-color-names/`.
