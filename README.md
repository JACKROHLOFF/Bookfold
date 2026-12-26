# Bookfold

A web page that turns a picture into a folding pattern, so you can make a sculpture from the pages of an old book.

<!-- Screenshot: index.html open with the sample heart, showing the settings, the front view and the first rows of the pattern. Save it as docs/heart.png and replace this comment with ![Bookfold with the sample heart pattern](docs/heart.png) -->

## What it does

- Takes a bold picture and the size of your book, and works out where to fold each leaf.
- Shows how the finished book will look before you start.
- Prints a sheet of measurements to follow, one row per leaf.
- Offers folds only, or cuts and folds for pictures with holes and inner detail.
- Works offline. Your picture stays in the browser.

## How it works

Plain HTML and JavaScript, with no packages or build step.

| File | Contents |
| --- | --- |
| `index.html` | The page: settings, preview and printing |
| `pattern.js` | The pattern math, with no page code |
| `pattern.test.js` | Tests |

A book fanned open to 180° does not space its pages evenly: they bunch up near the covers. For leaf *i* of *N*, seen from the front, the position in millimetres is

```text
x = −depth × cos(π × (i − 0.5) / N)
```

The generator reads the picture at each of those positions. It rounds marks to 0.5 mm, drops marks shorter than 3 mm and joins gaps under 3 mm. Folds stop 10 mm short of the spine.

The method comes from a 318-page book folded by hand. Two measured columns from that pattern are part of the tests. The preview does not model paper thickness or a stiff binding.

## Run locally

[Download the project](https://github.com/JACKROHLOFF/Bookfold/archive/refs/heads/main.zip), unzip it, and open `index.html`. Keep `pattern.js` in the same folder. There is nothing to install.

To make a pattern:

1. Measure the pages, not the cover. Count the leaves (sheets of paper) and enter twice that number as pages.
2. Choose a high-contrast PNG or JPEG and adjust the threshold until the shape is clear.
3. Print on US Letter, landscape, at 100% with headers and footers off. Check that the printed 100 mm bar measures 100 mm.
4. Test a few rows on scrap paper. Cuts can't be undone.

| Method | How to read a row |
| --- | --- |
| Corner folds | Measure A and B down from the top along the outer edge. Measure T along the top edge and D along the bottom edge, toward the spine. Fold along A–T and B–D. |
| Cut & fold | Cut 10 mm inward at each mark. Leave the listed ranges forward and fold the rest back. |
| Empty row | Fold the whole edge back: 12 mm for corner folds, 10 mm for cuts. Leave the blank leaves at each end alone. |

## Contributing

- Change the math in `pattern.js` and the page in `index.html`.
- Run the tests with Node.js before opening a pull request:

```sh
node pattern.test.js
```

---

No license has been chosen yet.
