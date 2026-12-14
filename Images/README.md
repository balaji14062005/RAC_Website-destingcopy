# Rotaract Club of Agni College of Technology — Website

Open `index.html` in any browser to view the site. No installation needed.

## Folder layout

```
rotaract-website/
├── index.html                      <- the website (do not rename)
├── rotaract-logo.jpg               <- club logo (already included)
├── rotary-logo.png                 <- Rotary logo (already included)
├── district-banners-combined.png   <- district logos (already included)
└── images/                         <- PUT ALL YOUR PHOTOS HERE
```

## Rules for naming photos (read this first)

1. Save every photo inside the `images` folder.
2. The file name must match the label shown on the empty box on the website, exactly.
3. Use only lowercase letters, numbers and underscores. No spaces, no capital letters.
4. Use `.jpg`, `.png` or `.webp`. Example: `nyra_1.jpg` or `nyra_1.png`.
5. `_1` is the cover photo shown on the project card and the first photo in the pop-up. Use your best photo as `_1`.
6. Each project has 3 photo boxes (`_1`, `_2`, `_3`). Missing photos simply stay as labelled boxes.
7. After saving, refresh the page. Nothing else needs to change.

Tip: resize photos to about 1600 px wide before adding them, so the site loads fast.

## Project photos

| # | Project | Date | File names |
|---|---------|------|-----------|
| 1 | NYRA – Club Orientation | 12 Jul 2026 | `nyra_1.jpg`, `nyra_2.jpg`, `nyra_3.jpg` |
| 2 | ARAN – Installation Ceremony | 1 Aug 2026 | `aran_1.jpg`, `aran_2.jpg`, `aran_3.jpg` |
| 3 | No Drug Awareness Campaign | 7 Aug 2026 | `no_drug_awareness_1.jpg`, `no_drug_awareness_2.jpg`, `no_drug_awareness_3.jpg` |
| 4 | Begin Workshop | 27–28 Aug 2026 | `begin_workshop_1.jpg`, `begin_workshop_2.jpg`, `begin_workshop_3.jpg` |
| 5 | FIZZ – Culturals for a Cause | 31 Aug 2026 | `fizz_1.jpg`, `fizz_2.jpg`, `fizz_3.jpg` |
| 6 | Blood Bank – Blood Donation Camp | 6 Sep 2026 | `blood_bank_1.jpg`, `blood_bank_2.jpg`, `blood_bank_3.jpg` |
| 7 | Medical Screening Camp | 5–9 Oct 2026 | `medical_screening_1.jpg`, `medical_screening_2.jpg`, `medical_screening_3.jpg` |
| 8 | All Is Well | 14 Oct 2026 | `all_is_well_1.jpg`, `all_is_well_2.jpg`, `all_is_well_3.jpg` |
| 9 | HUG RYLA 6.0 | 24–25 Oct 2026 | `hug_ryla_1.jpg`, `hug_ryla_2.jpg`, `hug_ryla_3.jpg` |
| 10 | The Network Effect | 31 Oct 2026 | `network_effect_1.jpg`, `network_effect_2.jpg`, `network_effect_3.jpg` |
| 11 | Anbin Sirippu | 5–6 Nov 2026 | `anbin_sirippu_1.jpg`, `anbin_sirippu_2.jpg`, `anbin_sirippu_3.jpg` |
| 12 | C2C – Campus Cleaning Drive | 16 Nov 2026 | `c2c_1.jpg`, `c2c_2.jpg`, `c2c_3.jpg` |
| 13 | StepIn – Green Rotaractors Orientation | 20 Nov 2026 | `stepin_1.jpg`, `stepin_2.jpg`, `stepin_3.jpg` |
| 14 | The Connecting Dots | 25 Nov 2026 | `connecting_dots_1.jpg`, `connecting_dots_2.jpg`, `connecting_dots_3.jpg` |
| 15 | Freelancing 101 | 27 Nov 2026 | `freelancing_101_1.jpg`, `freelancing_101_2.jpg`, `freelancing_101_3.jpg` |
| 16 | Flashback Fiesta | 28 Nov 2026 | `flashback_fiesta_1.jpg`, `flashback_fiesta_2.jpg`, `flashback_fiesta_3.jpg` |
| 17 | LoL – RYLA 2.0 | 29 Nov 2026 | `lol_ryla_1.jpg`, `lol_ryla_2.jpg`, `lol_ryla_3.jpg` |

## Gallery section (8 photos, any event)

`gallery_1.jpg` to `gallery_8.jpg`

## Parent club section (above the footer)

| Box | File name |
|-----|-----------|
| Logo box 1 (already filled) | `rotary-logo.png` in the main folder |
| Logo box 2 (already filled) | `district-banners-combined.png` in the main folder |
| Photo 1, 2, 3 | `parent_1.jpg`, `parent_2.jpg`, `parent_3.jpg` in `images` |

To swap a logo, replace the file in the main folder and keep the same name.

## Common changes

- **More or fewer photos per project:** open `index.html`, find `var SHOTS=3;` and change the number. Then name files `_1`, `_2`, `_3`, `_4` and so on.
- **Edit a project's text:** in `index.html`, find the project name inside the `var P=[` list. Each line holds the date, role, organiser, hosts, impact and description.
- **Add a new project:** copy one full line in that list, paste it after the last one, and change the text. The first word (for example `nyra`) is the photo file name prefix, so use lowercase and underscores.

## Troubleshooting

- Photo not showing: check the name matches the box label exactly, it is in `images`, and the extension is jpg, png or webp.
- Logos not showing: keep the three logo files in the same folder as `index.html`.
- On a web host, upload the whole `rotaract-website` folder, keeping the structure above.
