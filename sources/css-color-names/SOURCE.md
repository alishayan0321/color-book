# Source — `css-color-names`

The 148 colour names and hex values in Color Book come from this upstream project:

- **Repository:** https://github.com/bahamas10/css-color-names
- **File used:** `css-color-names.json` (vendored here verbatim as `css-color-names.json`)
- **Author:** Dave Eddy
- **Licence:** MIT — see [`LICENSE`](LICENSE) in this folder; the upstream `README.md` is vendored beside it.
- **Fetched:** 2026-12-18, from `https://raw.githubusercontent.com/bahamas10/css-color-names/master/css-color-names.json`

`index.html` already contains the finished table, so nothing is generated at build time.

The upstream list is a JSON object mapping lowercase CSS colour names to `#rrggbb` hex strings.
It includes the CSS aliases (`aqua`/`cyan`, `fuchsia`/`magenta`, `gray`/`grey`, …), which is why
the count is 148 names rather than 148 distinct colours.
