# Design

## Feel

Calm and simple. In practice: one page, one list, one box to type in. No pop-ups, and nothing to learn.

## Look

- Light grey page (`#f4f4f4`), with each item on a white rounded card with a soft shadow. Set in `src/static/css/styles.css`.
- Green "Add Item" button and red bin, both from Bootstrap (`src/static/css/bootstrap.min.css`). Do not edit that file.
- The font is Lato, loaded from Google. Without internet the browser's own font is used, and that is fine.

## Wording

Short and friendly, with no computer words. Example: "No items yet! Add one above!"

## How it is built

The browser page (`src/static/js/app.js`) sends requests to a small server (`src/index.js`). The server saves to one file through `src/persistence/`.

- The page is React turned into plain JavaScript by the browser itself. There is no build step, so edit `app.js` and reload.
- If `MYSQL_HOST` is set, the app uses a MySQL database instead. `mysql.js` and `sqlite.js` offer the same functions, so a change to one needs the same change in the other.

## Keep it this way

- No build step.
- Buttons with only a picture keep their `aria-label`. Screen readers and the verify check both use it.

## Assumptions

- Keeping the current look, because nobody asked for a new one.
