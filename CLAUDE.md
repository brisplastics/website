# Plastics Unique website: instructions for Claude

Read this before changing anything in this repository.

## What this is

- The website for **Plastics Unique** and its hospital range **Sov Services**, both trading names of **Brisbane Plastics Company Pty Ltd** (ABN 14 699 248 658), 45a Millennium Place, Tingalpa QLD 4173.
- A static site. GitHub (`brisplastics/website`) → Netlify site **bpc-site** → domains plasticsunique.com.au (primary), brisplastics.com.au and sovservices.net.au (both redirect to plasticsunique.com.au). DNS is in Cloudflare.
- Netlify publishes the `main` branch as it is. There is no build command on Netlify: the pages are generated here and committed.

## Who decides

- **Mat (Mathew Bowden)** runs the website. Karen and Elbe send change requests and files to Mat. Bruce Bairstow is co-owner.
- Only Mat or Bruce can approve a change going live. A request passed on from someone else is a reason to prepare the change on staging, not to put it live.
- Any new claim about the business or its products (certifications, numbers, materials, approvals) needs Mat or Bruce to confirm it is true before it goes on the site.

## How every change goes live

1. Make the change on the **`staging`** branch only. Every staging commit message ends with **`[skip netlify]`** (Netlify charges for builds, so staging is not built).
2. Batch several changes into one release where you can.
3. Show Mat what changed (a short list, plus screenshots for anything visual).
4. Merge to **`main`** only when Mat or Bruce says **"merge"**.
5. After the merge, check the change on https://plasticsunique.com.au (Netlify takes a minute or two).

Never edit `main` directly. Never use the "Work with an AI agent" box in Netlify: it changes the site outside this process.

## Where the source is

The HTML in the repository root is generated. **Edit the generator in `_src/`, never the HTML.**

| File in `_src/` | What it holds |
|---|---|
| `shell.py` | Page shell: header, footer, phone, email, address, strapline |
| `catalogue_data.py` | Product catalogue (pages under `/products/`), facts, related links, old-site redirects |
| `catalogue.py` | Builds the product pages and the products index |
| `hospital.py` | Hospital (Sov Services) pages and the hospital order form: Xero item codes, old Sov codes, colours, FAQs |
| `printing.py` | UV printing pages (`/uv-printing/`), price cards, pool and safety sign pages |
| `forms.py`, `forms_items.py` | The general quote form (`quote-request`) and its item lists |
| `quote.js` | All form behaviour in the browser: item lists, colour rules, the email text each form sends |
| `colours.py` | Material colour ranges and numbers (PU numbering, which also feeds PU-FLOW) |
| `legal.py` | Privacy and terms pages |
| `build.py` | Puts it all together: pages, sitemap, robots, llms.txt, `netlify.toml` redirects |
| `extra.css` | Site styles added on top of the base stylesheet |
| `photos/`, `photo_manifest.json`, `process_photos.py` | Product photos and how they map to products |
| `brand/`, `email/` | Logos and icons; `email/` holds PNGs for email signatures and HTML emails |

## How to build

The build needs two inputs that are not in `_src/`:

- **The original v6 pages**, from the repository's first commit:
  `git worktree add /tmp/v6wt f1d8061 && cp -a /tmp/v6wt/. ~/v6src/ && rm -rf ~/v6src/.git && find ~/v6src -name desktop.ini -delete && git worktree remove --force /tmp/v6wt`
- **The current product photos**: `mkdir -p ~/photo_out/assets/img && cp -a assets/img/products ~/photo_out/assets/img/`

Then copy `_src/` to a work folder, add `README.md` and `CLAUDE.md` from the repository root, make your edits there, and build:

```
BPC_REDIRECT=1 python3 -I ~/work/build.py ~/v6src ~/out ~/photo_out
```

It prints `59 pages` (more if you added pages). **Always set `BPC_REDIRECT=1`**, or the brisplastics.com.au redirects are left out.

Before you commit, build once with no edits and compare `~/out` with the repository (`diff -rq`). Only the `?v=` version stamps should differ. If anything else differs, stop and find out why before you change anything.

## How to commit

To staging (replace the whole tree with the build output):

```
git checkout staging && git reset --hard origin/staging
git rm -rq --cached . && find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a ~/out/. ./ && git add -A
git commit -m "<what changed> [skip netlify]" && git push origin staging
```

To live, only after "merge":

```
git checkout main && git reset --hard origin/main
git rm -rq --cached . && git checkout origin/staging -- . && git clean -fdq && git add -A
git commit -m "<what changed>" && git diff --quiet HEAD origin/staging && git push origin main
```

The `git diff --quiet` check stops the push if `main` would not match `staging` exactly.

## Facts and wording rules

- Australian English, Australian dates (dd/mm/yyyy), no em dashes, plain words.
- **Phone:** (07) 3396 3744 only. No 1300 number anywhere.
- **Email:** sales@plasticsunique.com.au. (support@sovservices.net.au still works: it forwards to sales@.)
- **Claims confirmed true, OK to use:** Australian made in Tingalpa; Sov Services since 1994; supplied to more than 250 hospitals and wards; 20 kW rooftop solar; hospital folders designed with nursing staff; folders stand up to ward cleaning products (30 years of repeat orders).
- **Claims removed, do not use:** "recyclable" or "recycled"; "infection control approved". Do not repeat "Made in Tingalpa" on every product.
- No customer names, logos or artwork in photos or text without written permission.
- No prices on the hospital order form. Prices on the price cards are ex GST and must say so.
- Xero is the master list of item codes. **Do not invent item codes.** The hospital form shows the Xero code with the old Sov code beside it ("was SS-PCU-03") so purchasing systems can match reorders.
- Folder colours use the PU-FLOW numbering with the old Sov number beside it (e.g. "Light Grey 2 (was Sov Grey 07)"). The Sov-to-PU colour match was confirmed by Elbe on 11/12/2026 and is in `hospital.py`.

## Forms

- Three Netlify forms: `quote-request` (general), `print-quote` (UV printing), `hospital-order`. All email sales@plasticsunique.com.au.
- If you add a form, it also needs an email notification set up in Netlify (Project configuration → Notifications → Form submission notifications), and someone must click the confirmation link Netlify sends to sales@. Until then nothing is emailed: in December 2026, 15 hospital orders sat unseen in Netlify because of this. Test every new form with a real submission.
- Netlify → Forms shows every submission. Check it weekly against what reached sales@.

## Do not

- Do not change DNS, Cloudflare, Netlify settings or email routing. Tell Mat what is needed instead.
- Do not remove the redirect or 410 rules in `build.py`: they keep old WordPress spam and old URLs out of Google.
- Do not put passwords, keys or tokens in this repository, in commit messages or in chat.
- Do not add tracking, chat or third-party scripts without Mat's approval.

## Other files

- Photo shot list (what photos the site still needs): `PU_Website_Photo_Shot_List_v<N>_CAI.xlsx` in Google Drive, Product Photos folder.
- `/CLAUDE.md` and `/README.md` are blocked from public view by a rule in `netlify.toml`.
