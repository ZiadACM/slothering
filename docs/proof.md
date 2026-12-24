# Proof: Slothering, second version

Slothering was called Loadout when these tests were run.

24 December 2026. Claude wrote Slothering, followed its steps by hand, and played the owner. That is weaker proof than a stranger using it.

## What was built

| | Even, a cost-splitting app | Muddy Paws, a dog walker's starter pack |
|---|---|---|
| Kind | App, from an empty folder | Documents only, no app |
| Result | One page that opens in a browser | Welcome letter, price list and booking form, each in Word and PDF |
| Tickets | 6 | 5 |
| Verify check | 18 checks, clicking through a real browser | 19 checks on the finished files |
| Broken on purpose | 6 ways. 5 caught at once. The sixth showed a weak check, which was fixed and then caught it. | 5 ways, all caught |
| Untouched copy | Passes | Passes |

## Real problems it found

- **App:** a double click on "Mark as paid" settled the next person's debt too. Fixed.
- **App:** two open windows could overwrite each other's list. Fixed.
- **Documents:** the booking form didn't say where to send it. Fixed.
- **Documents:** the phone number and insurance company were never given. The check lists them as "NEEDS YOU" and nothing was made up.

## The finish guard

The guard is a small script that stops Claude finishing early. Run by hand, it:

- sent Claude back while a ticket was open, and when the app was broken
- let Claude finish when everything passed
- gave up after 40 tries, so a stuck build can't run all night

## The skill list and the personal skill

- All 49 GitHub links open.
- These installed from GitHub without errors: Taste, Impeccable, Matt Pocock's, document skills, frontend-design, Humanizer, Marketing, Supabase, Expo, Game starter, Ponytail, Addy Osmani's, Emil Kowalski's, Diagram design, Frontend slides, GSAP, FFmpeg skill, security-guidance and pstack. Logo design was read, but installing and trying it was blocked here. Remotion, Cloudflare's security audit and the Scientific skills have no installer that Slothering uses. They were downloaded, but copying them into a project was not tried.
- Installing is not the same as using. Only Taste, Matt Pocock's and the document skills were used in a sample project.
- For each skill Slothering may pick, the main instructions and anything it runs by itself were read, not every file. For the Scientific skills, only the overview and the list of skills were read. NVIDIA's skill safety scanner was not run, because installing it was blocked here.
- EffectCraft 0.26.0 was downloaded from GitHub, matched its checksum, and made a two-second animated title from the command line on Linux. The other Craft apps were not tried.
- A personal skill was written for the dog walker. Its rules were turned into checks. The check failed on the old welcome letter and passed after the letter was changed to match.

## Five projects on paper

Company website, job portfolio, ad trailer, coffee shop brand and personal tool were walked through the instructions. Nothing was built. This found gaps, now fixed in the instructions: no checks for video or print files, a skill that never makes the final video unless told to, a logo skill that stops to wait, and the rule against invented facts covering documents only. The video measuring commands were run on a test clip and caught a planted two-second black gap.

## Where the steps were not followed exactly

- No fresh helper was started for each ticket. One Claude did all of them, including the final review.
- App tickets 3 to 5 were built and saved together, and so were all the documents.
- The app's code for "who owes whom" was written one ticket early.

## Not tested

- A real unattended run: the fresh helpers, the guard inside a live session, waiting for a usage limit, and carrying on afterwards.
- Windows and Mac.
- A real beginner.

The first version's proof is in `proof-first-version.md`.
