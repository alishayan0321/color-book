# Color Book — CSS colour codes

All 148 CSS named colours on one page, grouped by hue: **Reds, Oranges, Yellows, Greens, Cyans,
Blues, Purples, Pinks, Neutrals**. Each row has the colour patch, the name and its **HEX**, **RGB**
and **HSL** code. Click any code to copy it.

```
index.html    the whole page: the groups, the labels and 148 rows
styles.css    the styling (dark by default)
app.js        one function: copyText()
sources/      the colour names, vendored from css-color-names (MIT)
tests/        serve.mjs (a tiny static server) and verify.mjs (the checks)
```

## Run it

```
node tests/serve.mjs 8126      # http://127.0.0.1:8126
```

Opening `index.html` straight from disk works too — nothing is downloaded.

## Edit it

There is no build step: `index.html` **is** the source. Every colour is one line:

```html
<div class="row" data-name="aliceblue"><div class="chip" style="--c:#f0f8ff"></div><div class="name">aliceblue</div><div class="code" onclick="copyText(this)">#f0f8ff</div><div class="code" onclick="copyText(this)">rgb(240, 248, 255)</div><div class="code" onclick="copyText(this)">hsl(208, 100%, 97%)</div></div>
```

Copy a line to add a colour, change the three codes in place, or move the line into another
`<section class="group">` to change its group. `data-name` is what the row is called when you
search the file.

## Check it

```
node tests/verify.mjs
```

Headless Chrome: 32 checks — the nine groups and their counts, three codes per row, the sample
values, clipboard copy, no console errors, and no sideways scroll on a phone.
Screenshots are written to `screenshots/`, which is ignored by git.

## Credit

Colour names and hex values come from
[bahamas10/css-color-names](https://github.com/bahamas10/css-color-names) by Dave Eddy, used
under the MIT licence; the upstream JSON, README and LICENSE sit in `sources/css-color-names/`.
