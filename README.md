# Bookfold

**Developer alpha** · Offline pattern maker for folded books.

Turn a silhouette into a sculpture made from the edges of a book. Choose a picture, enter the sheet dimensions, and print one set of measurements for each physical leaf.

**[Download the project](https://github.com/JACKROHLOFF/Bookfold/archive/refs/heads/main.zip)**, unzip it, and open `index.html` with `pattern.js` beside it. The sample heart works offline. No installation, uploads, or account required.

## Before folding

Check the page count against the physical leaves. Try a few marks on scrap paper before cutting or folding the book.

## The original experiment

The starting point was a 318-page book opened flat to 180°. Its 159 sheets measured 188 mm tall by 130 mm deep. Five sheets at each end stayed untouched, leaving 149 to shape. The first pattern used cuts to preserve interior details. A later version placed two figures side by side using only corner folds. This tool generalizes those experiments to new artwork.

## Make a pattern

1. Measure the paper itself. Count usable sheets twice to get the page count. The odd-page column assumes numbering starts at 1.
2. Choose a bold PNG or JPEG. Adjust the threshold to separate foreground from background. The tool crops empty borders and fits one or two copies without stretching.
3. Check the preview and any simplification warnings. Test a few sheets with scrap paper before committing, especially when a fold approaches the spine.
4. Print on US Letter landscape at 100% with browser headers and footers off. Verify the 100 mm bar. Stand the book upright and fan the leaves along the guide. The spokes show angles and can be extended for deeper books.

| Method | How to read a row |
| --- | --- |
| Corner folds | Measure A and B down from the top along the outer edge. Measure T and D toward the spine on the top and bottom edges respectively. Fold along A–T and B–D. This preserves one continuous interval per sheet, filling holes. |
| Cut & fold | For raised ranges 3–43.5 and 72–183 mm, cut 10 mm inward at all four endpoints. Leave those two ranges forward and fold the intervening and outside tabs back. Cuts are irreversible. |
| Empty column | Fold back the whole edge by 12 mm for corner mode or 10 mm for cut mode. Leave the designated margin sheets alone. |

## Why the spacing changes

An evenly fanned book looks compressed near both covers. For leaf *i* of *N*, viewed from the front, the projected position in millimetres is

```text
x = −depth × cos(π × (i − 0.5) / N)
```

In the original book, leaf 63 samples 42.85 mm left of center and leaf 80 samples the center. The generator reads vertical runs of foreground there, rounds endpoints to 0.5 mm, drops bands under 3 mm and joins gaps under 3 mm. Corner insets stop 10 mm short of the spine.

The preview models the raised silhouette. Paper thickness, recessed tabs, binding stiffness and uneven spacing affect the physical result. Each run generates a fresh pattern and assumes no prior folds.

## Checks

Run `node pattern.test.js` with a recent Node.js release. The tests include two measured columns from the original projected pattern, symmetry, margins, a two-copy center gap, fold limits and invalid inputs.
