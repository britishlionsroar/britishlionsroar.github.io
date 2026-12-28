# Reform UK Policy & Document Library: Production Specification

**Page:** https://britishlionsroar.github.io/reform-uk-policy-document-library.html
**Repository:** britishlionsroar/britishlionsroar.github.io
**Extracted from live code:** commit 04b3ceb, 12 December 2026
**Status:** Agreed in principle by Steve, 12 December 2026. Sections marked **[PROPOSED]** are not built yet. Everything else describes the site as it is now.

**Living document:** this file is the current rulebook. Any change to the production rules is made here, only with Steve's approval, and recorded in the change log at the end.

This is the single rulebook for anyone working on the library: Claude, ChatGPT or a new conversation. If this file and an AI's memory disagree, this file wins.

---

## 0. Roles

| Who | Responsibilities |
|---|---|
| **ChatGPT: research and production** | Daily search for new Reform UK policies, documents and substantive frontbench commitments (scheduled task in place). Initial research, fact-checking and source verification. Obtaining original documents and source links. Written material. Summary graphic and explainer graphic, optimised to the size targets in section 9. Works to this specification |
| **Claude: library manager and publisher** | Maintains this specification, the inventory and the project history. Reviews GPT's material. Prepares or finalises PDFs and Read Online pages. Uploads assets to GitHub. Integrates entries into the library and the graphics gallery. Keeps formatting, buttons, tags, file names and links consistent. Checks everything before publishing. **The only AI that commits to the repository** |
| **Steve: editor and publisher** | Approves every entry, every change to these rules and every publish |

## 1. Ground rules

1. **One document, one home.** Every entry appears once, in one section. Topic filtering is handled by tags (section 7), never by copying a card into another section.
2. **Nothing is published without Steve's approval.** "Look at" or "review" means discuss first.
3. **Only one AI commits to the repository at a time.** Whoever is publishing reads the current file from the repo immediately before editing. Nobody edits from an old copy.
4. **No renaming of entries, sections or buttons** without Steve's agreement.
5. **Headline policies 01–10 follow Reform's own numbering** (09 Rebuild Britain's Armed Forces, 10 Back Small Business Owners).
6. **No duplicate listings.** If a headline policy has its own paper, the headline row uses that paper's links and no separate card is created.
7. **Original wording is preserved.** Reading pages are reformatted copies. Claims and figures remain attributable to the source.
8. **The tag list is fixed.** New tags only with Steve's say-so.

---

### 1a. Independent status (approved by Steve, 13 December 2026)
The library must never be mistaken for an official Reform UK website. Keep the main title and branding, but always show:
- Hero eyebrow: **Independent reference library**.
- Beneath the introduction, the statement: "Compiled and maintained by Steve English. This is an independent resource, not an official Reform UK website."
- The same statement in the footer and in the "About this library" section.
- Meta description, og:description and twitter:description of the library, and the og/twitter descriptions of every `share/` page, say "An independent library compiled by Steve English" (short form; the "not an official Reform UK website" wording is used on the page itself, not in sharing descriptions). New share pages copy this wording.

## 2. Entry classification (three tiers)

| Tier | What qualifies | Treatment |
|---|---|---|
| **1. Formal documents and legislation** | Official policy papers, bills and formal programme documents | Full card: Read Online, PDF, View Graphic, Explainer Graphic, Official Source |
| **2. Substantive policy commitments** | An explicit statement by a Reform MP or frontbencher that a policy is in place or will be (speech, interview, post or statement) where Reform hasn't yet published a document. Example: banning visas from six named countries | **Treated as policy. Full card, same as Tier 1.** We create the PDF from the statement, speech or post, and the summary and explainer graphics. Button label `PDF Download (webpage copy)`, with the standard note on the reading page. This is existing practice (e.g. NHS Hospital Parking, S.A.F.E. Policing, Rebuild Britain's Armed Forces) |
| **3. Supporting statements and developments** | Commentary, interviews or speeches that expand on a policy already in the library. Example: the Danny Kruger interview on Civil Service reform | Not a separate entry. Added as a dated "Related statement" link inside the existing card it supports |

**Test for Tier 2 versus Tier 3:** does it commit a future Reform government to a specific action that isn't already in the library? If yes, Tier 2. If it explains or restates an existing policy, Tier 3. If it only criticises the government, it doesn't go in.

---

## 3. Page structure (current)

Sticky navigation, in this order:

| Nav label | Section id | Section heading | Format |
|---|---|---|---|
| Headline policies | `#headline` | Current headline policies | Numbered table, rows 01–10 |
| Detailed papers | `#papers` | Detailed policy papers | Card grid |
| Landlords | `#landlords` | Landlords | Card grid |
| First 100 Days | `#programme` | First 100 Days / Our Pledges to You | Card grid |
| 2024 Contract | `#contract` | Our Contract with You: Reform UK 2024 | Card grid |
| Research & agreements | `#other` | Research, agreements & supporting documents | Card grid |
| Announcements | `#announcements` | Additional policy announcements | Card grid |
| Government reform | `#government` | Government & Civil Service Reform (sub-heading "Working Proposals") | Card grid |
| All graphics | `all-policy-graphics.html` | Separate gallery page | Image gallery |

Note: in the page body, Landlords sits *before* Detailed papers, but the nav lists it after. This is a minor mismatch.

Tier 2 entries go in **Additional policy announcements** (`#announcements`), as now. No new section is needed.

**[PROPOSED]** additions:
- A filter bar and search box under the nav (section 7).
- Once tags are live, Steve can decide whether Landlords and Government reform stay as sections or fold into the others.

---

## 4. Design tokens (from the live CSS)

| Token | Value | Use |
|---|---|---|
| `--navy` | `#092b43` | Hero, headings, primary buttons, footer |
| `--teal` | `#17b7b5` | Accent bar, section rules, PDF button |
| `--ink` | `#17242c` | Body text |
| `--muted` | `#63727a` | Secondary text |
| `--paper` | `#f3f7f7` | Page background |
| `--line` | `#dbe5e7` | Card borders |
| Link colour | `#087188` | Text links |
| Font | Arial, Helvetica, sans-serif | Whole page |
| Card | white, 1px `--line` border, 12px radius, 19px padding | |
| Grid | `repeat(auto-fit, minmax(245px, 1fr))`, 14px gap | |

---

## 5. HTML templates

### 5a. Headline row (Tier 1, numbered)

```html
<tr id="ENTRY-ID" class="policy-anchor">
  <td class="n">NN</td>
  <td>POLICY TITLE <a class="policy-permalink" href="#ENTRY-ID" aria-label="Permanent link to this entry" title="Permanent link to this entry">🔗</a> <button type="button" class="policy-copy" data-policy-id="ENTRY-ID" aria-label="Copy direct link to this policy">Copy link</button><span class="row-src">Source: SOURCE DOCUMENT NAME</span></td>
  <td><div class="card-links">
    <a class="btn small" href="READ-PAGE.html">Read Online</a>
    <a class="btn small alt" href="FILE.pdf" download>PDF Download</a>
    <a class="btn small" href="GRAPHIC.png">View Graphic</a>
    <a class="btn small" href="explainers/EXPLAINER-NN-Name.png">Explainer Graphic</a>
    <a class="btn small outline" href="OFFICIAL-URL">Official Source</a>
  </div></td>
</tr>
```

### 5b. Card (Tier 1)

```html
<article class="card policy-anchor" id="ENTRY-ID">
  <div class="tag">CATEGORY · DATE</div>
  <h3>TITLE <a class="policy-permalink" href="#ENTRY-ID" aria-label="Permanent link to this entry" title="Permanent link to this entry">🔗</a> <button type="button" class="policy-copy" data-policy-id="ENTRY-ID" aria-label="Copy direct link to this policy">Copy link</button></h3>
  <div class="card-links">
    <a class="btn small" href="READ-PAGE.html">Read Online</a>
    <a class="btn small alt" href="FILE.pdf" download>PDF Download</a>
    <a class="btn small" href="policy-graphics/NAME.png">View Graphic</a>
    <a class="btn small" href="explainers/EXPLAINER-Name.png">Explainer Graphic</a>
    <a class="btn small outline" href="OFFICIAL-URL">Official Source</a>
  </div>
</article>
```

**Card order (fixed):** category/date line → title with 🔗 and Copy link → the five buttons → any extra text below the buttons, in this order: description or source note (`<p class="card-note">`), then related statements (`<p class="related">`). Nothing goes between the title and the buttons.

### 5c. Policy commitment (Tier 2)

Uses the Tier 1 card template (5b) exactly. The category line reads `CATEGORY · DD Month YYYY`, the description names the spokesperson and role, and the PDF button reads `PDF Download (webpage copy)`.

### 5d. Related statement inside an existing card (Tier 3)

**Display rule:** related statements sit inside a collapsed toggle below Official Source, labelled `Related statements (N)` (teal outline, ▾). Collapsed by default; still searchable (a search hit opens it). Short source notes (`card-note`) stay visible below the buttons.


Used when a later statement develops a policy already in the library: it restates it, clarifies it, or strengthens or narrows it. No new entry is created, and the entry count does not change. The statement is added to the existing card after `.card-links`. It must say plainly how it changes the existing policy (e.g. "strengthens… from conditional, graded restrictions to an outright ban"), cite the page of the existing document where relevant, and link to the official source. Multiple statements go in date order, newest last.

```html
<details class="related-toggle"><summary>Related statements (N)</summary>
<div class="related"><strong>Related statement · DD Month YYYY</strong><br>
  NAME, ROLE: what was committed. How this changes the policy in this document (page N). <a href="OFFICIAL-URL">Reform UK statement</a></div>
</details>
```

First use: Ending the Asylum Scam, Zia Yusuf's six-country visa ban, 11 December 2026.

---

## 6. Buttons

Every button must appear in this order. Leave a button out only where the rules below allow it.

| # | Label | Class | Behaviour | Rule |
|---|---|---|---|---|
| 1 | `Read Online` | `btn small` | Opens our hosted reading page | Always (Tier 1) |
| 2 | `PDF Download` | `btn small alt` (teal) | `download` attribute | Always (Tier 1) |
| 2b | `PDF Download (reference compilation)` | `btn small alt` | `download` attribute | Use when Reform has not published the full content itself and our PDF compiles it from other sources. The card carries a `row-src` line naming those sources, and the Read Online page and PDF say plainly that it is not an official document |
| 2a | `PDF Download (webpage copy)` | `btn small alt` | `download` attribute | Use this label when the PDF is our copy of a webpage, statement, speech or post, not an official PDF |
| 3 | `View Graphic` | `btn small` | Opens the summary graphic PNG | Always (Tier 1). Multi-graphic documents use `View Graphics` or `View Graphics — N images`, linking to a gallery page |
| 4 | `Explainer Graphic` | `btn small` | Opens the explainer PNG | Always (Tier 1), **except** the Party Constitution and the Reform–RN MoU, which keep only their existing graphic |
| 5 | `Official Source` | `btn small outline` (white, navy border) | Opens Reform's original | Always where an official original exists |

Also on every entry: the 🔗 permalink and the `Copy link` button (`data-policy-id` = the entry id).

---

## 7. Topic tags and filter (built 13 December 2026)

### How it works
- Each entry gets a `data-topics` attribute holding one to three topic keys, e.g. `data-topics="defence resilience"`.
- Small topic chips show on each card. They use a new class, `.topic-chip`, because `.tag` is already used for the category/date line.
- A filter bar under the nav shows one button per topic, plus "All". Clicking a topic hides every entry without that key. Sections that end up empty hide too.
- A search box filters by title and description text.
- In short: the search box finds entries by your own words; the topic buttons are ready-made searches that also catch documents where the word isn't in the title. Existing sections stay as they are.
- The filter writes to the URL (`#topic=energy`), so a filtered view can be shared as a link.
- Nothing is duplicated. One card, many ways to reach it.

### Fixed topic list (approved by Steve as the starting set, 12 December 2026)

| Key | Label |
|---|---|
| `immigration` | Immigration & Borders |
| `economy` | Economy, Tax & Business |
| `welfare` | Welfare & Work |
| `health` | Health & NHS |
| `housing` | Housing, Planning & Landlords |
| `energy` | Energy & Net Zero |
| `defence` | Defence & National Security |
| `justice` | Law, Order & Justice |
| `education` | Education & Skills |
| `food` | Agriculture, Food & Fisheries |
| `transport` | Transport & Infrastructure |
| `government` | Government, Constitution & Elections |
| `brexit` | Brexit & the EU |
| `resilience` | National Resilience |

### Draft tagging of existing entries

| Entry | Topics |
|---|---|
| 01 Operation Fortress | immigration |
| 02 Deport All Illegal Migrants | immigration, justice |
| 03 Net Negative Immigration | immigration, economy |
| 04 Our NHS Needs Reform | health |
| 05 Raise the Personal Allowance | economy |
| 06 End Lawless Britain | justice |
| 07 Cut Energy Bills / Scrap Net Zero | energy, economy, resilience |
| 08 Reverse the Jobs Tax | economy |
| 09 Rebuild Britain's Armed Forces | defence, resilience |
| 10 Back Small Business Owners | economy |
| Private Landlords | housing, economy |
| Section 24 | housing, economy |
| Affordable Social Housing | housing |
| Apprenticeship Wage Credit | education, economy |
| Making Welfare Work | welfare |
| Agriculture & Fishing | food, resilience |
| Planning Teal Paper | housing |
| Election Integrity Bill | government |
| Ending the Asylum Scam | immigration |
| Economic Rescue Plan | economy, energy |
| National Security Review | defence, resilience |
| Serving the Crown | government |
| First 100 Days | (all its topics) |
| Our Contract with You 2024 | (all its topics) |
| Party Constitution | government |
| Reform–RN Memorandum | government |
| NHS Hospital Parking | health |
| S.A.F.E. Policing Plan | justice |
| Scrap the Overnight Visitor Levy | economy |
| Restoring Government | government |
| Storm and Sunshine | government |
| Fixing the Centre | government |

---

## 8. File naming and locations

### Current reality (mixed, from earlier work)
- Headline graphics sit in the repo root with inconsistent names (`POLICY-01.Operation Fortress Stop the Boats.png`, `POLICY-05-Raise-...png`, some with `-FINAL`).
- Card graphics are mostly in `policy-graphics/`. One has a random-ID name: `policy-graphics/1154fe51-...png` (NHS Parking).
- Landlord files sit in the root.
- Explainers are all in `explainers/` with a consistent naming pattern.
- Links mix absolute (`https://britishlionsroar.github.io/...`) and relative paths.

**Existing files are not renamed.** Renaming breaks links already shared in groups.

### Rule for all new entries
| File | Location and name |
|---|---|
| Reading page | `/slug.html` |
| Our PDF | `/slug.pdf` |
| Summary graphic | `/policy-graphics/slug.png` |
| Charts and figures shown on the reading page | `/figures/slug-figure-N.png` (lazy-loaded) |
| Explainer graphic | `/explainers/EXPLAINER-Title-In-Caps.png` |
| Optimised copy of an official PDF | `/slug.pdf` (this is the PDF Download button) |

- `slug` is lowercase with hyphens, matches the entry `id`, and has no spaces, dates or `-FINAL` suffixes.
- Links in the library use absolute `https://britishlionsroar.github.io/` URLs.

---

## 9. Graphics

| Type | Current dimensions | Current size | Target size |
|---|---|---|---|
| Headline summary graphic | 1080×1080 (01–08), 1254×1254 (09–10) | 1.5–2.3 MB | 200–500 KB |
| Card summary graphic | 1122×1402 (portrait 4:5) | 1.3–2.4 MB | 200–500 KB |
| Explainer graphic | 1920×1280 (3:2 landscape) | 350–450 KB | 400–800 KB (already fine) |
| Landlord graphics | 1672×941 and 1600×900 | 2.3 MB and 80 KB | 200–500 KB |

- **New summary graphics:** 1122×1402 portrait. **New explainers:** 1920×1280 landscape.
- All graphics carry Steve English's signature and the Reform UK rosette, consistent with existing graphics.
- **No standard disclaimers** (e.g. "proposed repeals, not enacted law", "policy proposal, not law"). The heading and attribution already show these are Reform UK commitments. Applies to new graphics; existing graphics are left as they are.
- **Topic chips** use the approved library labels exactly (section 7), e.g. `Government, Constitution & Elections` as one chip, and match the entry's tags.
- Keep PNG format. Compress with palette or lossless optimisation, and check small text at 100% zoom before replacing any existing file.

---

## 10. PDFs and reading pages

- **Official PDFs:** our hosted download copy is optimised where practical. The rules:
  - Text, tables, charts, page numbering and hyperlinks must be preserved. Text pages are never turned into images.
  - Lossy compression is allowed on images only, such as a cover recompressed from 300 to about 200 DPI. It must still look clean on screen.
  - The untouched official original stays available through the **Official Source** button, and the original file is retained separately.
  - GPT optimises the file before handing it over. Claude does not receive oversized files to compress afterwards.
- **Webpage-only announcements and frontbench statements (Tier 2)** are turned into a PDF copy. The button reads `PDF Download (webpage copy)`, and the reading page carries the standard note: *"Reading/PDF copy of an official webpage, prepared [date]. Source wording and table text are retained; layout has been reformatted… This is not a separately issued official policy PDF. Source claims and opinions remain attributable to their author."*
- **Our own PDFs:** target under 1 MB where practical.
- **Hansard extracts:** reproduce the relevant Reform speaker's contribution in full, with the official vote result and the Bill's legislative status. Label the material clearly as an extract from Hansard, not the complete debate, and link directly to the complete parliamentary record, including opposing contributions. Hansard is reproduced under the Open Parliament Licence.
- **Where Reform's published figures differ from the official record:** keep Reform's original wording and add an editorial clarification giving the official figure (e.g. Heathrow vote: Reform 89–77, Hansard 91–78).
- **Webpage copies must reproduce the source wording in full.** A summary in our own words is not a webpage copy and is not used as the PDF Download.
- **Graphics** are optimised to the section 9 targets by GPT before handover.
- **Reading page template** (from `safe-policing-plan.html`):
  - same navy/teal palette
  - header with the type label, title and "Source published [date]"
  - nav links: Back to library · PDF · Official source · View graphic
  - the note box, then the body text
  - max width 900px

---

## 11. Speed and mobile (findings)

The library page itself is light: 44 KB, and no images load until a button is clicked. The slowness the admin noticed will come from what opens *after* a click:

| File | Size | Problem |
|---|---|---|
| `nhs-hospital-parking.pdf` | **19.9 MB** | Our webpage copy. It should be well under 1 MB |
| `cost-of-the-boriswave.html` (Read Online for 03) | **6.8 MB** | Images embedded inside the HTML (6 base64 images) |
| `making-welfare-work.pdf` | 7.4 MB | Official original, so keep it |
| `our-contract-with-you-2024.pdf` | 6.5 MB | Official original, so keep it |
| Summary graphics (about 30 files) | 1.3–2.4 MB each | Compress to the targets in section 9 |

- `all-policy-graphics.html` already uses `loading="lazy"`.
- On screens under 650px, the headline table switches to stacked cards (already built).

---

## 12. Current inventory: 42 entries

(This corrects my earlier figure of 33. That count included the "Working Proposals" sub-heading.)

- **Headline 01–10:** Operation Fortress; Deport All Illegal Migrants; Net Negative Immigration; Our NHS Needs Reform; Raise the Personal Allowance to £15,000; End Lawless Britain; Cut Energy Bills by £250 and Scrap Net Zero; Reverse the Jobs Tax; Rebuild Britain's Armed Forces; Back Small Business Owners
- **Landlords (2):** Private Landlords; Section 24
- **Detailed papers (12):** Affordable Social Housing; Apprenticeship Wage Credit; Making Welfare Work; Agriculture & Fishing; Planning Teal Paper; Election Integrity Bill; Ending the Asylum Scam; Economic Rescue Plan; National Security Review; Serving the Crown; Stopping the Burnhamwave; Heathrow Airport (Third Runway) Bill
- **Programme (1):** First 100 Days
- **Contract (1):** Our Contract with You 2024
- **Research & agreements (2):** Party Constitution; Reform–RN Memorandum
- **Announcements (11):** NHS Hospital Parking; S.A.F.E. Policing Plan; Scrap the Overnight Visitor Levy; Ten Golden Rules of British Sovereignty; First 25 EU Regulations Proposed for Repeal; Reverse Labour’s Spelling, Grammar and Assessment Changes; Cap and Shrink the UK Tax Code; Keep the BBC Levy Off Council Tax Bills; Scrap the Draft Conversion Practices Bill; Scrap Military Net Zero; End Free Accommodation and Healthcare for Illegal Migrants
- **Government reform (3):** Restoring Government; Storm and Sunshine; Fixing the Centre

### Known inconsistencies (to be fixed only with approval)
- The two Landlords cards have no Official Source button. They are our own briefings, so this may be deliberate.
- Category/date lines are inconsistent. Some show only a date (`19 October 2026`), others show a category and date.
- The nav order doesn't match the page order (Landlords).
- Headline graphic file names are inconsistent (section 8). Leave them as they are.

---

## 13. Pending new entries (December 2026)

| Entry | Tier | Section | Status |
|---|---|---|---|
| Stopping the Burnhamwave | 1 | Detailed papers | Built: reading page, card, gallery entry. Tags `immigration brexit economy` |
| Ten Golden Rules of British Sovereignty | 1 | Announcements (webpage copy) | Built. Tags `brexit immigration government` |
| First 25 EU Regulations to Be Repealed | 1 | Announcements (webpage copy) | Built. Full list from Reform UK's LinkedIn post (1 Dec 2026) plus Jenrick's speech; reclassified from reference compilation 13 Dec 2026 |
| Heathrow Airport (Third Runway) Bill | 1 | Detailed papers | Built. Webpage copy of Reform announcement + Hansard speech; Official Source = Parliament Bill record. Tags `transport economy` |
| Six-country visa ban (Yusuf) | 3 | Related statement on Ending the Asylum Scam | Published 12 Dec 2026 |
| English spelling & grammar tests (Braverman) | 2 | Announcements (webpage copy) | Built. Tag `education` |
| Tax code simplification (Jenrick) | 2 | Announcements (webpage copy) | Built. Tags `economy government` |
| Council opposition to the BBC levy | 2 | Announcements (webpage copy of both Reform articles) | Built. Tags `economy government` |
| Conversion therapy legislation (Braverman) | 2 | Announcements (webpage copy of both Reform articles) | Built. Tags `justice education government` |
| National resilience (MacIntyre) | 3 | Related statement on National Security Review | Built |
| Civil Service reform interview (Kruger) | 3 | Related statement on Serving the Crown | Built |

---

## 14. Publishing pack (one per Tier 1 or Tier 2 entry)

The producer sends:

1. `slug.pdf`
2. `policy-graphics/slug.png`
3. `explainers/EXPLAINER-Name.png`
4. Reading page text, with headings marked
5. Entry details: title, id/slug, section, category line, date, description and official URL
6. Topic tags, chosen only from the approved list, given as the HTML attribute, e.g. `data-topics="immigration brexit economy"`

The publisher builds the card from section 5, using the content exactly as supplied, and shows Steve before committing.


## 16. Source preservation (public library and documentary archive)

We keep two things: the **public library**, which people browse and share, and the **documentary archive**, which makes sure we never lose the evidence the library is built on. A summary helps people find their way, but it is never a substitute for the source itself.

### 16.1 Complete preservation

| Source | What we preserve |
|---|---|
| Official Reform PDF | The complete, untouched original (`/originals/`) alongside our optimised public copy |
| Official Reform webpage or announcement | A complete word-for-word copy |
| Speeches and interviews | The complete published transcript or article |
| Hansard | The complete relevant debate or proceeding (`/sources/`), even where the public reading page shows only an extract (section 10) |
| Parliamentary Bills | The complete Bill text once published, plus a dated status record at each stage. Earlier status records are kept |
| Social media statements | The complete text, a screenshot, and associated media where permitted |
| Supporting research documents | The complete original, wherever that is lawful |
| Amended sources | The original version and the updated version, kept separately and dated |

### 16.2 Copyright and public access

- Material that copyright or licensing stops us republishing, in particular **newspaper articles**, is **never uploaded to the public repository**.
- The public library shows an attributed reference note instead: outlet, author, headline, date and time, the facts relied on, any short permitted quotation, and the original link. The note must say plainly that it is a reference, not the preserved source.
- A complete **private** copy may be kept where the law allows. Steve saves these himself from his own browser (Print → Save as PDF) into the private archive. Claude does not make full copies of press articles.

### 16.3 Storage

| Location | Contents |
|---|---|
| `/sources/` | Supporting material that can lawfully be public: Reform pages, transcripts, Hansard, Bill status records, Reform politicians' posts. Named `slug-YYYY-MM-DD.html` and `.pdf` |
| `/originals/` | Untouched official documents that can lawfully be public |
| Private archive (Steve's own storage, outside GitHub) | Anything that cannot be publicly redistributed, mainly press articles |
| `SOURCES-INVENTORY.md` | One line per preserved source: title, author, publisher, publication date, capture date, original URL, saved filename, and public or private access |

### 16.4 Links in the public library

- Where a saved public copy exists, a **Saved copy** link sits beside the original link: on the card, in related statements and on reading pages.
- The original link stays for independent checking, but the library must not depend on it.
- Where the supporting document is already in the library, link to our existing copy and don't duplicate it.
- If an original address breaks or redirects, update the Official Source link and record the old address on the reading page.

### 16.5 Capture

- Capture through a normal browser at the time the entry is built. Reform's site blocks automated downloads.
- Endnotes and footnotes inside a document we reproduce are part of that document. They are kept as published, but the sources they cite are not preserved one by one.
- Webpage copies must be complete. A summary must never be labelled or presented as a webpage copy.

### 16.6 Primary sources first (research rule for GPT)

- Every fact in an entry must come from a primary source: Reform's website, Reform's official social accounts (including LinkedIn and X), its MPs' own accounts, Hansard or Parliament.
- If GPT cannot find a complete primary source, it must give Steve targeted, copy-paste-ready search terms (one per line) to find it, **before** falling back on press reporting.
- Press reporting is used only if the primary-source search fails. It is then labelled a reference compilation (button 2b), and the primary-source search is repeated later.
- First case: the First 25 EU Regulations, where the full list was later found on Reform UK's official LinkedIn post.

## 15. Publishing checklist (every new entry)

**Before publishing**
1. Card in the right section, in the fixed card order, with the correct `data-topics` from the approved list.
2. All five main action buttons point at real files: Read Online, PDF Download, View Graphic, Explainer Graphic, Official Source.
3. **Share page:** `share/slug.html` (copied from an existing share page) and `policy-graphics/slug-preview.png` (1200 × 630, summary graphic centred on navy). The Copy link button points here; without it the link is broken.
4. Social metadata on the share page and reading page: og:title, og:image (the preview), twitter:card, matching the entry.
5. Gallery entry in `all-policy-graphics.html`.
6. Library count and the footer "Updated" date.
7. Search and filtering tested: the entry appears under each of its topic buttons and for a search on its title.
8. Desktop and mobile previews checked.
9. **Sources preserved** (section 16): complete copies saved (`/sources/`, `/originals/`); press sources given a reference note on the site and listed for Steve’s private archive; a "Saved copy" link beside each external link; every source recorded in `SOURCES-INVENTORY.md`.
10. Inventory and change log in this file.

**After publishing (live addresses)**
11. All five buttons load.
12. Copy link destination loads and redirects to the entry.
13. The Facebook preview image loads, and the share page carries the right title and image.
14. Every "Saved copy" link loads.

---

## Change log

| Date | Change | Approved by |
|---|---|---|
| 12 Dec 2026 | Specification created from live code (commit 04b3ceb) | Steve |
| 12 Dec 2026 | Tier 2 commitments get full treatment, in Announcements | Steve |
| 12 Dec 2026 | Roles agreed; 14 topic tags approved as the starting set | Steve |
| 12 Dec 2026 | Hosted copies of official PDFs are optimised (text, tables, charts, page numbers and links preserved; originals via Official Source and retained separately); GPT optimises all files before handover | Steve |
| 12 Dec 2026 | GPT supplies approved topic tags with every publishing pack | Steve |
| 12 Dec 2026 | Stopping the Burnhamwave added (entry 33); reading-page figures go in /figures/ | Steve |
| 12 Dec 2026 | Ten Golden Rules added (entry 34); webpage copies must be verbatim, not summaries | Steve |
| 12 Dec 2026 | First 25 EU Regulations added (entry 35); reference-compilation label and sourcing rule added | Steve |
| 12 Dec 2026 | Heathrow Third Runway Bill added (entry 36); Hansard copies reproduce the Reform speech and the result, with opposing speeches linked rather than reproduced | Steve |
| 12 Dec 2026 | Hansard extract rule and official-figure clarification rule approved | Steve |
| 12 Dec 2026 | Related statement format adopted (5d); first use: Yusuf visa ban on Ending the Asylum Scam. Entry count unchanged at 36 | Steve |
| 12 Dec 2026 | Spelling, grammar and assessment changes (Braverman) added (entry 37) | Steve |
| 12 Dec 2026 | Cap and Shrink the UK Tax Code (Jenrick) added (entry 38) | Steve |
| 13 Dec 2026 | Keep the BBC Levy Off Council Tax Bills added (entry 39) | Steve |
| 13 Dec 2026 | Scrap the Draft Conversion Practices Bill added (entry 40) | Steve |
| 13 Dec 2026 | MacIntyre resilience interview added as related statement on National Security Review; entry count unchanged at 40 | Steve |
| 13 Dec 2026 | Kruger Civil Service statement added as related statement on Serving the Crown; original 11-item backlog complete; entry count 40 | Steve |
| 13 Dec 2026 | Card layout fixed: buttons directly under the title; descriptions, source notes and related statements always below the buttons | Steve |
| 13 Dec 2026 | Search box and 14 topic filters built; all 40 entries tagged; related statements collapsed into a toggle; share pages and previews added for 9 entries that lacked them; publishing checklist added | Steve |
| 13 Dec 2026 | Mobile swipe hint for topic buttons; publishing checklist expanded; short source notes stay visible | Steve |
| 13 Dec 2026 | Source preservation (section 16): public library and documentary archive separated; complete preservation rules; private archive for press; source inventory; checklist item | Steve |
| 13 Dec 2026 | 9 supporting sources saved; Burnhamwave original stored; NHS Parking copy replaced with full wording; headline 03, 05–08 and 10 Official Source links made specific; 3 Preparing for Government links moved to Substack | Steve |
| 13 Dec 2026 | First 25 EU Regulations reclassified as webpage copy (Reform UK LinkedIn post + speech); press references removed; primary-sources-first research rule (16.6) | Steve |
| 13 Dec 2026 | Graphics: standard disclaimer lines dropped for new graphics; topic chips must use the exact approved labels | Steve |
| 13 Dec 2026 | Independent status (1a): eyebrow, intro statement, footer, About section and all sharing descriptions state the library is independent and not an official Reform UK website | Steve |
| 27 Dec 2026 | Scrap Military Net Zero (MacIntyre) added (entry 41) | Steve |
| 28 Dec 2026 | End Free Accommodation and Healthcare for Illegal Migrants (Yusuf) added (entry 42) | Steve |
