# Climate Trailway
> Find your way into the climate movement.

The Climate Trailway helps people find their **way of helping**: the
strengths they already use to care for their communities, and can use for
the climate too. Six colors, each with an archetype (like the Connector or
the Navigator) and three words for how it helps, sit at the center of the
trail.

A project of **Seventh Campus**. Live at **https://climatetrailway.com/trail/**.

* **Creator:** Heather Succio
* **Status:** Public preview

The colors, their words, the look, the owner, and the footer come from the
**Seventh Campus core** (the seventhcampus-core repository, served at
core.seventhcampus.com/v1/). How every Seventh Campus site writes and looks,
including the plain-words and contrast rules, is in the core's
**VOICE.md**. This README covers only what the Trailway adds.

---

## The Trail

A learning trail laid out like a state park:

1. **Trailhead:** get your bearings and pick a way of helping. Each one is
   its own trail, marked by its color, like trail blazes.
2. **Markers 1 to 4:** meet your way of helping, on your own trail.
3. **Climate Pavilion:** where every trail meets. Pick a topic and visit
   its exhibit. It's a place, not a numbered marker.
4. **Markers 5 to 7, the Return Trail:** a story, your own place, and the
   other helpers. The same for everyone, in the park's wood brown.
5. **Visitor Center:** the end of the trail. Choose a first step, find
   ways to help on the Bulletin Board, and take home a Field Guide
   (print, save as PDF, download, or keep a link).

The Field Guide is a keepsake, not a place: it gathers what the reader did,
notes included, and asks nothing new.

## The Cards

**climatetrailway.com/cards/** holds the starter pack of the Seventh Campus
card deck. It's a working page, kept out of search results (`noindex`) and
not linked from the Trail yet.

* **Draw a pair.** Two face-down cards turn over to one action and one
  topic. The page asks how that action could help with that topic, gives
  the Trail's own idea for the pair, and links to that trail and exhibit.
* **The deck.** All 18 action cards, all 9 topic cards, and the card back.
* **Print a set.** Letter paper at playing-card size (2.5 × 3.5 inches),
  nine to a page, with lines to cut along. A checkbox adds a page of backs
  after each page of cards, for two-sided printing.

None of the card text is written in `cards/`. `cards.js` reads it from the
core and the Trail's own data, so the cards and the Trail always match:

| On the card | Comes from |
|---|---|
| Color and archetype ("Red · Anchor") | The core's `colors.js` |
| Action word, phrase, and "For example" | `trail/data/adult/trails/<color>.js`, the "Three typical actions" |
| Topic name, icon, teaser, and source chapter | `trail/data/adult/topics.js` and `trail/icons.js` |
| The idea for a drawn pair | `trail/data/adult/exhibits/<topic>.js`, its `work` lines |
| Card colors and tints | The core's `atlas.css` |

## Where everything lives

| Path | What's in it |
|---|---|
| `trail/index.html` | The Trail's page shell |
| `trail/trail.js` | Draws the page from the data; behavior only |
| `trail/exhibits.js` | How each kind of block is drawn |
| `trail/titles.js` | Every universal stop title, written once |
| `trail/icons.js` | Every icon the Trail and the Cards use, written once |
| `trail/trail.css` | The Trail's look |
| `trail/data/adult/` | **All the Trail's words.** One file per trail and per exhibit, plus `shared.js`, `topics.js`, and `trailhead.js`. Adult pack: 9th-grade reading level or lower |
| `trail/images/` | `share.jpg`, the picture shown when the site or this repository is shared; and the site icons |
| `cards/` | The Cards page: `index.html`, `cards.js` (builds every card, the draw, and the print sheet), `cards.css` |
| `seventhcampus-core.js` | **The one place the code names the core's address** |
| `index.html` | Forwards climatetrailway.com to /trail/ |
| `404.html`, `404.js` | "Page not found", with the shared footer. Also forwards the old legal-page addresses (/terms, /privacy, /accessibility) to seventhcampus.com |
| `CNAME`, `.nojekyll` | The site's address, and "serve every file as it is" |
| `.github/workflows/check-links.yml`, `.lycheeignore` | The weekly link check (the core's shared one), and the sites this repository skips |

## Making common changes

* **Trail words:** edit the files in `trail/data/adult/`. Titles live once
  in `trail/titles.js`. The Cards follow.
* **Adding a trail or an exhibit:** one file in `trail/data/adult/`, plus
  its import and entry in `trail/data/adult/index.js`.
* **An exhibit's key:** saved-spot links name exhibits by key. If a key
  changes, add the old key to `OLD_KEYS` in `trail/trail.js`, so saved
  links still open the exhibit that took it in.
* **An icon:** edit `trail/icons.js`. The Trail and the Cards follow.
* **Card sizes:** every size on a card is in `em`, set from `--card-size` in
  `cards/cards.css`: 15px on screen, 12px in print.
* **Colors, archetypes, their words, the owner, or the footer:** change
  them in the core, not here.

## Addresses

The Trail stays at **/trail/** on purpose: its saved-spot links
(climatetrailway.com/trail/#green-water) depend on that address, so keep
the folder's name.

Old addresses keep working once they forward to /trail/ at the registrar:
stewardshiptrail.com and trailmap.climatecolor.com. climatecolor.com was the
site's address until October 2026.

Inside the code, some old names stay as keys so saved links keep working:
`lodge` is the Pavilion, `back` is the Return Trail, and `finish` is the
Visitor Center.

## How it's built

Plain HTML, CSS, and JavaScript (ES modules), with no build step and no
dependencies. There are no accounts and no tracking; notes and answers stay
on the reader's own device. Each page carries a Content Security Policy
that allows code and styles only from this site, the core, and Google
Fonts. There are no inline scripts, so there are no fingerprints to keep up
to date.

## Links

Every outside link is written out in full. Sources also carry an `archive:`
link to a saved copy on the Wayback Machine. The weekly link check runs the
core's shared check, which also saves a Wayback copy of any source in
`trail/data` that lacks one.

## Publishing

GitHub Pages serves this repository from the main branch, at the top level,
at **https://climatetrailway.com**. Files keep Windows line endings (CRLF).

## Trying it locally

```
cd climate-trailway
python3 -m http.server
```

Then visit `http://localhost:8000/trail/`. The pages need an internet
connection, since the core loads from core.seventhcampus.com.

## History

Until October 2026, this site (then climatecolor.com) also held a home
page, the Climate Color Wheel, and the Climate Color Directory. The Wheel
now has its own repository. In November 2026 the shared core moved out of
this repository into seventhcampus-core.

---

## Organizations

Looking to facilitate Climate Trailway workshops, run team assessment
cohorts, or access enterprise L&D tools for your organization? Seventh
Campus offers workshops, facilitated team mapping, B2B toolkits, and
organizational resources. Visit [seventhcampus.com](https://seventhcampus.com)
or reach out to **climatecolor@seventhcampus.com** to learn more.
