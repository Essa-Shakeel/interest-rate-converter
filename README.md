# Interest Rate Converter

APR, APY, EAR and Canadian semi-annual mortgage rates: convert between any of them.

**Live demo: [essa-shakeel.github.io/interest-rate-converter/](https://essa-shakeel.github.io/interest-rate-converter/)**

[![Interest Rate Converter screenshot](assets/preview.png)](https://essa-shakeel.github.io/interest-rate-converter/)

[![tests](https://github.com/Essa-Shakeel/interest-rate-converter/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/interest-rate-converter/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #89 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Everyday Money.

## Features

- Converts a nominal rate at any compounding frequency to an effective annual rate (EAR)
- Goes the other way: from an effective annual rate to every nominal compounding frequency
- Shows periodic rates and the $10,000 one-year result for each frequency
- Monthly payment rate for a Canadian semi-annual mortgage quote
- Works with continuous compounding

## How it works

Effective annual rate is `(1 + r/m)^m - 1` for a nominal rate `r` compounded `m` times a year, and `e^r - 1` for continuous compounding. The reverse is `m x ((1 + EAR)^(1/m) - 1)`. A semi-annual mortgage rate is converted to its monthly nominal equivalent the same way.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/interest-rate-converter.git
cd interest-rate-converter
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
