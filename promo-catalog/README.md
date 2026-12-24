# Promo catalog and slide-video brief

Context and instructions for a Grok assistant that builds promotional slide videos and show visuals for **Stronger by Grace** and **FrequentSuspicion**.

This folder holds the public-facing catalog of what has been built, plus briefs for three pieces of work:

1. A **longer promo slide video** for strongerbygrace.com that features the live show and covers FrequentSuspicion, strongerbygrace.com, Outkast Live, and the other forward-facing pages.
2. **Creative assets for the new overnight show**, which is previewed during the day and plays all night starting at midnight Pacific.
3. A **fresh, original replacement invitation** for *A Simple Invitation*, so the show opens with an invitation that is new original work.

Internal technology and infrastructure are intentionally left out. This is about what viewers see and hear.

## Files

| File | What it is |
| --- | --- |
| `CATALOG.md` | The public catalog: the live show, Outkast Live, the Stronger by Grace site and its pages, FrequentSuspicion and its releases, song titles, and seven-song sets. |
| `PROMO-SLIDE-VIDEO.md` | Brief for the longer promo slide video: purpose, audience, what to cover, a suggested structure, visual style, calls to action, and what to leave out. |
| `OVERNIGHT-SHOW.md` | Brief for creative help on the new overnight show: the assets to prepare and how they fit the show cycle. |
| `REPLACEMENT-INVITATION.md` | Brief for a fresh, original replacement invitation for *A Simple Invitation*. |
| `PROMPT-FOR-GROK.md` | One prompt that covers all of this work, ready to paste into the assistant that will do it. |

## Start here

1. Read the repository `README.md`, `design-tokens.css`, and `obs-overlays.css`, and look at `reference-frames/`.
2. Read `CATALOG.md`.
3. Read the brief for the piece you are making.
4. Save finished work in a folder named for its purpose, for example `generated/promo/`, `generated/overnight-show/`, or `generated/invitation/`.

## Rules for everything in this folder

- This repository is public. Do not add secrets, keys, tokens, stream keys, private hostnames, machine names, private file paths, or personal information.
- **Do not add full song lyrics here.** Song titles, release names, and short public descriptions are fine. If lyrics are needed for songwriting, Greg may attach his private lyrics file, `FrequentSuspicion-song-lyrics.md`, directly to the assistant.
- FrequentSuspicion is a **project and an experience**, never a "band."
- Public titles, descriptions, tags, credits, and filenames never mention internal tools or generators.
- Song videos hold the approved titled artwork still for the whole song. No zooms, pans, or Ken Burns motion on song artwork.
- Any landing or live page in this repository forwards visitors to `https://www.strongerbygrace.com/live`. Do not change or remove those redirects.
