# Security

## What we protect

The household's list. It is not secret, but losing it would hurt. It is stored in one file at `/etc/todos/todo.db`, or wherever `SQLITE_DB_LOCATION` points.

## Secrets

None in normal use. With MySQL, the password comes from `MYSQL_PASSWORD` or a file named in `MYSQL_PASSWORD_FILE`. Never write it in the code.

## Claude must ask first

- Publishing the app or making it reachable from the internet
- Anything that costs money
- Deleting or moving the saved list
- Adding a new package
- Changing how the list is stored

## Known gaps

Noticed while setting up. This is not a full security review.

- **No login.** Anyone who can open the page can change or delete everything (`src/index.js`).
- **The old tests delete the real list** unless `SQLITE_DB_LOCATION` is set (`spec/persistence/sqlite.spec.js`).
- **Items are not checked by the server.** A request with no name saves a blank item (`src/routes/addItem.js`).
- **No backup** of the list file.
- **Some packages have known problems.** `npm audit` lists them.

## If something goes wrong

Stop the app first, then copy the list file somewhere safe before trying to fix anything.

## Assumptions

- The home network is trusted.
