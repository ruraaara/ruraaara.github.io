# Dara’s Portfolio

[![Chibi Dara sits on a crescent moon beside a bunny-eared robot. The lettering reads: Hi, I’m Dara, Statistics Student.](img/pratinjau-link.jpg)](https://ruraaara.github.io)

**Visit it at [ruraaara.github.io](https://ruraaara.github.io)**

I study statistics, and I wanted a portfolio that feels like opening a game event, not another dashboard. Each project is an event screen, each tool is a planet, and 2026 is a winding road that chibi me walks along with a robot companion.

The site is plain HTML, CSS, and JavaScript, with GSAP for the motion. Almost everything on it is drawn in SVG: the scenery, the characters, the lettering, and all 33 enamel pins.

## Projects

| Project | The question behind it |
|:---:|:---|
| <img src="img/pin/fuwa.svg" width="80" height="80" alt="FUWA pin: a plane seeding a cloud"><br>**FUWA** | Which regencies have the best clouds for seeding today, and where does fire most need preventing?<br><br>2nd place, UEC Logika UI 2026<br>[Dashboard](https://ruraaara.github.io/Fuwa/), [code](https://github.com/ruraaara/Fuwa) |
| <img src="img/pin/lumen.svg" width="80" height="80" alt="Lumen pin: a lantern with a city at night inside"><br>**Lumen** | How much can night lights seen from space tell us about poverty in a region?<br><br>Finalist, ASEC Unair 2026<br>[Map](https://ruraaara.github.io/Lumen/), [code](https://github.com/ruraaara/Lumen) |
| <img src="img/pin/agrialert.svg" width="80" height="80" alt="AgriAlert pin: a magnifying glass over rice leaves"><br>**AgriAlert** | Can farmers identify a rice disease from just a photo, and prepare for El Niño at the same time?<br><br>Satria Data 2026<br>[App](https://agrialert-zyf8kn3qh5pl6zqxk6xfv7.streamlit.app/), [code](https://github.com/ruraaara/agrialert) |
| <img src="img/pin/malas.svg" width="80" height="80" alt="MaLaS ngoding pin: a cat asleep on a keyboard"><br>**MaLaS ngoding** | How can people who don’t code yet still try classification, regression, and clustering?<br><br>Statistical ML course<br>[App](https://ruraaara.pythonanywhere.com/), [code](https://github.com/ruraaara/MaLaS-ngoding) |
| <img src="img/pin/cdc.svg" width="80" height="80" alt="Placement Monitoring pin: a briefcase and a graduation cap"><br>**Placement Monitoring** | At which stage do most candidates drop out, and which students are most ready to be placed?<br><br>CDC SSF UNS 2026<br>[Dashboard](https://ssf-uns-dashboard-comp-5cnjoaiywt8yccebdyvhvm.streamlit.app/), [code](https://github.com/ruraaara/SSF-UNS-Dashboard-Comp) |

The site also holds 13 coursework badges, 20 tools in the Tool Galaxy, and 14 stops along the 2026 Trail.

## Concept and design

The concept and art direction are mine. I had the idea, picked the references, and decided what stayed and what had to be redone.

- **Structure.** Projects as event screens with a preview window beside each mission card, tools as planets in a bubble chart, the year as a road to scroll along, and a menu that stays locked until you have seen everything.
- **Characters.** Chibi me and a robot that shares my bunny ears. I chose the hairstyle and the proportions, and marked up the drafts until the anatomy looked right.
- **Look.** Soft pastel skies with a few bright highlights, a different ornament for each title board, lettering that tells a story, and flat enamel pins instead of glossy badges. The starting point was the event screens in Genshin Impact.
- **Retouching.** In Figma I reworked the pine leaves and the chibi’s hair highlight, and set how fine the grain should be.

The palette, type, spacing, and the rules that keep the boards calm are in [DESIGN.md](DESIGN.md).

## Things to look for

- The stars behind the home screen are real constellations: Lepus, the hare, and Crux, which is called Gubug Penceng in Javanese. Scorpius sits on the Tool Galaxy board.
- The Poisson regression badge is a koi, because *poisson* is French for fish.
- The bookshelf on the Statistics in R badge holds 11 books, one for each subject. Their heights follow a normal curve.
- On the orange juice badge, the orange slice is a pie chart and the glass is a bar chart.
- The key on the last badge has teeth shaped like git branches.
- The page ends above the clouds at Merapi and Merbabu, two volcanoes north of Yogyakarta. The hearts rise from Merapi’s crater.

## How the art is made

Complex pictures are broken into circles, ellipses, and tapered blades. The pieces are stacked, then joined under a single outline, so a cloud or a lock of hair reads as one shape.

- **Hair** is layered like a wig. The top layer is rounded and tucks into the cheeks and neck, and the long strands flick outward.
- **Ribbons** are two edges that cross at every twist, so the front and back of the fabric meet at one sharp point.
- **Small props**, such as lanterns, books, and paper planes, follow the same rules as the pins: flat color, one shade, one highlight, and a gold line that keeps its thickness.
- **Scenery** is drawn to fit the screen, and each section melts into the next through layers of clouds and bushes.

Scrolling stays light because only the section on screen moves, and it only moves with `transform` and `opacity`. Visitors who ask their device to reduce motion get a still version with no intro.

## Run it on your computer

```bash
git clone https://github.com/ruraaara/ruraaara.github.io.git
```

```bash
cd ruraaara.github.io
```

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Use a local server like this one, because the fonts don’t load when `index.html` is opened directly.

## Folders

```
├── index.html
├── css/style.css       layout, cards, buttons, menu
├── js/
│   ├── data.js         all content: text, numbers, colors, links
│   ├── app.js          puts the page together: entrances, menu, galaxy, trail
│   ├── shape.js        drawing toolkit: blades, clouds, leaves, ribbons, meteors
│   ├── deco.js         ornaments for the title boards and backgrounds
│   ├── banner.js       title boards
│   ├── judul.js        list of lettered titles (generated)
│   ├── chara.js        chibi Dara, the robot, the crescent moon
│   ├── scene.js        scenery and the joins between sections
│   ├── art.js          preview windows and planets
│   ├── fx.js           ribbon transition for menu jumps
│   ├── intro.js        opening animation
│   ├── meteor.js       meteors in the night sections
│   └── vendor/         GSAP and ScrollTrigger
├── img/                screenshots, pins, lettered titles, leaves, clouds
├── fonts/              Potta One, Mochiy Pop One, RocknRoll One
├── cv/                 public CV
├── figma-assets/       every drawing as a layered SVG for Figma
└── tools/              scripts that generate the pins, titles, clouds, and icons
```

Comments in the code are in Indonesian.

## Editing guide

<details>
<summary><b>Text, numbers, and links</b></summary>

<br>

Everything is in `js/data.js`.

| To change | Edit |
|---|---|
| Name, greeting, bio | `nama`, `sapaan`, `peran`, `bio` |
| Numbers on the home screen | `koin` |
| Email, LinkedIn, CV | `email`, `linkedin`, `cv` (leave one empty to hide it) |
| Projects | the objects in `proyek`: title, question (`tanya`), steps (`langkah`), findings (`temuan`), tools (`alat`), screenshot (`gambar`), `demo`, `repo` |
| Project colors | `warna`: `a` light, `b` accent, `c` dark, `d` middle, `e` buttons and labels |
| Ornament on the preview window | `motif`: `cloud`, `lantern`, `rice`, `paw`, or `plane` |
| Color of a finding | its third value: `gold`, `purple`, or `blue` |
| Coursework badges | `arsip.item`, where `pin` is a file name in `img/pin/` |
| Planets | `inventaris.alat`, where `di` lists the repos that use the tool |
| Stops on the trail | `jejak.item`, where `ke` is the id of the project it opens |

To add a project, copy one object in `proyek`, give it a new `id` (lowercase, no spaces), and add a 1200×750 screenshot to `img/` and a pin with the same name as the `id`. The screen, menu, and transition appear on their own. For a custom board and scenery, add the `id` to `PRESET` in `banner.js` and to `COL`, `SEAM`, `SEAMCOL`, and `BUILD` in `scene.js`.

If the site moves to another address, update `og:image` in `index.html` so link previews keep working.

</details>

<details>
<summary><b>Pins</b></summary>

<br>

One function draws one pin: `tools/pin-koleksi.js` (coursework), `tools/pin-kontak.js` (contact, skills, home screen), and `tools/pin-banner.js` (title boards). The drawing tools are in `tools/pin-dasar.js`.

```bash
node tools/bikin-pin.js
```

This rewrites every pin in `img/pin/` and the icon versions in `img/pin/kecil/`. Add names to redraw only those, for example `node tools/bikin-pin.js xo jeruk`. A pin drawn in Figma works too: export it as a 240×240 SVG with the same file name, and don’t run the script for that pin again.

</details>

<details>
<summary><b>Lettered titles</b></summary>

<br>

If a title in `js/data.js` changes, the site falls back to a normal font for that title. To redraw the lettering, edit its recipe in `tools/judul-resep.py` so the text matches `data.js` exactly, then run:

```bash
pip install fonttools shapely skia-pathops uharfbuzz
```

```bash
python3 tools/bikin-judul.py
```

The script downloads the lettering fonts from Google Fonts. Two aren’t there, Cottorway and Transforma Script: download them yourself and save them as `tools/.font/Cottorway.ttf` (the Bold style) and `tools/.font/Transforma.ttf`. Visitors never download them, because the letters are already shapes.

</details>

<details>
<summary><b>Chibi</b></summary>

<br>

Poses are in `POSE` in `js/chara.js`, and colors are in `C` at the top of the same file: `hair`, `hairD`, `hairM`, `hairT`, `hairL` for the hair, `iris`, `irisM`, `irisL` for the eyes, `ear` and `earP` for the ears, and `jac` and `trim` for the jacket. After a change, run `node tools/bikin-ikon.js` (needs Playwright) to update the icon.

</details>

<details>
<summary><b>Figma files</b></summary>

<br>

Drag the SVGs in `figma-assets/` into Figma. The layers are named, and [the guide](figma-assets/PANDUAN-FIGMA.md) is in Indonesian. After changing the drawing code, export them again with `node tools/ekspor-figma.js`.

</details>

## Credits

- **Text fonts:** Potta One, Mochiy Pop One, and RocknRoll One, under the SIL Open Font License ([fonts/OFL.txt](fonts/OFL.txt)).
- **Lettering fonts:** Cherry Bomb One, Leckerli One, Shrikhand, Titan One, Pixelify Sans, Bowlby One, Bagel Fat One, Oleo Script Swash Caps, Rammetto One, Mystery Quest, and Irish Grover, under the Open Font License, except Irish Grover, which is under Apache 2.0. Also Transforma Script by Fontfabric (free) and Cottorway by FoxType (free for personal use). Those two font files aren’t in this repo.
- **Animation:** [GSAP](https://gsap.com) and ScrollTrigger.
