# Design

## Feel

Bold, friendly and quick. The answer to "who owes whom" is the biggest thing on the screen.

## Look

- Deep green page, one broad pale sheet on it, and one coral button colour. Colours are named at the top of `style.css`.
- Font: Figtree, stored in `font.css`, so it works without internet. Keep `OFL.txt` beside it.
- Phone first. Buttons are at least 44 pixels tall.

## Wording

Short and plain. Buttons say what happens: "Add cost", "Mark as paid". Errors say what to fix: "Type an amount, such as 12.50."

## How it is built

Plain web page with no build step. `money.js` does the sums and knows nothing about the screen. `app.js` draws the screen and saves to the browser's own storage.

## Keep it this way

- Money is stored as whole pence, never as decimals. Decimals lose pennies.
- No downloads at run time. It must open with a double click.

## Assumptions

- The look was the owner's pick, "bold and fun". Exact colours were Claude's choice.
