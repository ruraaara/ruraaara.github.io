# Design guide

Concept and art direction by Dara. Every value below matches `:root` in `css/style.css`. When adding something, use the token (`var(--t4)`), not a loose number.

## Direction

**A portfolio as a game event map.** Each project is an event screen with its own scenery, tools are planets, and 2026 is a road that chibi Dara walks along.

- **Audience:** recruiters, lecturers, and competition juries who want to see what Dara can do in one scroll.
- **Feeling:** cheerful and starry, with numbers and results that stay easy to read.
- **One style for every object:** enamel pins. Flat color, gold metal lines between shapes, one small picture with a story in it.
- **Where it comes from:** Dara’s concept and reference boards, starting from the event screens in Genshin Impact.
- **One theme only:** the night sky. There are no separate light and dark modes.

**What to avoid**, because it makes the site feel like an online casino: glassy shine, glowing button edges, gradients inside buttons, cards, and badges, star ratings (★★★★★), wings, glossy gems, dice, and coins.

## Color

Large areas are soft. Bright color is saved for what should be seen first. Text has a contrast of at least 4.5:1 with its background.

| Token | Value | Role |
|---|---|---|
| `--txt`, `--txt2` | `#F6F3FF`, `#E1DBEC` | primary and secondary text on dark backgrounds |
| `--ink`, `--ink2` | `#47435E`, `#6A6480` | primary and secondary text on cream cards |
| `--onY` | `#3e2f6e` | text and icons on yellow |
| `--malam` | `#2B2F57` | page background |
| `--pearl` | `#FBF8F1` | cream cards |
| `--line` | `#E5DBC8` | lines on cream cards |
| `--panel` | `rgba(27,33,92,.72)` | panels over the night sky |
| `--bar` | `rgba(47,39,106,.97)` | top bar and bottom menu |
| `--yellow` | `#ffd66b` | main action: the Contact button and the icon circle in buttons |
| `--gold` | `#c9a76c` | metal lines on pins, frames, and buttons |
| `--goldL` | `#EBD39C` | hover lines and the selected planet |
| `--pink`, `--lilac`, `--violet` | `#EBC3D3`, `#AE9CC6`, `#62579B` | markers and category labels |
| `--focus` | `#FFE08A` | keyboard focus ring (dark purple on cream cards) |

**Section colors** (`--a` to `--e`, set by `app.js`): `a` light, `b` accent, `c` dark, `d` middle, `e` buttons and labels. Text on `e` is always white, so `e` has to be dark enough.

| Project | Color family | `e` |
|---|---|---|
| FUWA | sky blue | `#3b6abc` |
| Lumen | night purple | `#6c52c8` |
| AgriAlert | rice-field green | `#167a53` |
| MaLaS ngoding | lilac and pink | `#7656c9` |
| Placement Monitoring | dusk orange | `#ae502b` |

**Finding boxes** (fill, line): gold `#fde6ad`, `#cfa650`; purple `#e5d9fb`, `#a78ddd`; blue `#d5e6fb`, `#83aadf`. The colors only tell the boxes apart. They are not a ranking.

Badge Collection cards mix the pin color with midnight blue using `color-mix(in oklch, …)`. Mixed in `srgb`, the greens and oranges turn a dull brown.

Sky colors for each section are in `COL` and `GRAD` (`js/scene.js`). In the code, a color in lowercase (`#ffd98a`) stays exactly as written, and one in capitals (`#FF8FC7`) shifts toward the palette of its section.

## Type

| Font | Used for | Why |
|---|---|---|
| **Potta One** | buttons, labels, small headings | chunky with brush notches, like a game logo |
| **Mochiy Pop One** | numbers and `% + , .` inside Potta text | the 7 and the decimal point in Potta are hard to read |
| **RocknRoll One** | all reading text | round and friendly, still clear at small sizes |

All three are free (Open Font License, see `fonts/OFL.txt`) and stored in `fonts/`, 37 KB in total. Each has a single weight, so size and typeface show what matters, not boldness.

| Token | Size | Line height | Used for |
|---|---|---|---|
| `--t1` | 12px | 1.3 | tiny markers: medals, board ribbons on phones |
| `--t2` | 13px | 1.3 | labels, planet names, board ribbons on laptops |
| `--t3` | 14px | 1.45 | short notes |
| `--t4` | 16px | 1.6 | body text and buttons |
| `--t5` | 18px | 1.5 to 1.6 | bio, mission question, small card titles |
| `--t6` | 20 to 26px | 1.1 | numbers in the findings |
| `--t7` | 38px at most | 1 | board titles when the lettering isn’t used |
| `--t8` | 84 to 156px | .95 | Dara’s name when the lettering isn’t used |

**Writing style:** US English, short sentences, clear verbs on buttons (“Open dashboard”, “Copy email”). Decimals use a point (`0.705`), and dates are written as `Apr 26, 2026`.

### Lettered titles

Dara’s name and the nine board titles are pictures (`img/judul/*.svg`) that pair two typefaces, such as bubble letters with handwriting. The letters are already shapes, so visitors never download those fonts.

- **The letters tell a story.** Two words are stacked at an angle, and one or two letters hold something from the project: a sprout in “Agri”, a sleeping cat in “MaLaS”, stars in “Galaxy”, a magnifying glass in “Monitoring”, a road and a flag in “2026 Trail”.
- **The board stays visible.** It is half as tall as the pin (108 of 216), so two words fit and the frame stays whole around them. The letters and what they hold, such as a sprout, an ear, or a moon, stay inside the frame.
- **If a title doesn’t fit, the board changes,** and the letters don’t shrink until they look plain.
- **Even spacing.** The script measures the gaps: letters sit the same distance apart, and no word covers another.
- **Big word:** gradient fill, a dark outline, then a thin white line that follows the letters. **Small word in a thin font:** no white line, and a thicker dark outline.
- Each title uses two main colors from the table below: one matches the board and one contrasts with it.
- The real text is still there for screen readers.

### Title board ornaments

The lettering is already busy, so the ornaments have to be calm. The FUWA board is the standard.

1. **One flow, two clusters.** One flow hugs the board (a wave, cloud, vine, ribbon, or road), with one cluster at the pin and one at the right end. That’s all.
2. **Leave air above the title.** At most three small objects of the same kind, such as three lanterns or three paw prints.
3. **Three colors only,** and the pin, title, and ornaments share the same three. A color that shows up in just one place is in the wrong place.
4. **No repeats.** Something already in the pin or the title isn’t drawn again in the ornaments.
5. **The background steps back.** Large stars, lanterns, and paper in `scene.js` aren’t drawn near a board.

| Board | Board color | Light color | Accent |
|---|---|---|---|
| FUWA | blue `#5a8be0` | cloud white `#eaf4ff` | gold `#ffd95e` |
| Lumen | night purple `#6c52c8` | gold `#ffd36b` | light purple `#cdb9ff` |
| AgriAlert | green `#46a077` | shoot green `#a6e47c` | orange gold `#ffd153` |
| MaLaS ngoding | purple `#8a6be0` | mint `#8bf0d8` | pink `#f7c9e0` |
| Placement Monitoring | brick `#e07d58` | golden cream `#ffeec2` | orange `#ff9a5a` |
| Badge Collection | midnight blue `#4e66d4` | gold `#ffd873` | light purple `#cdb4ff` |
| Tool Galaxy | sea green `#3f9ea0` | mint `#94efde` | gold `#ffd36a` |
| 2026 Trail | magenta `#d0729f` | pink `#ffbdd9` | orange gold `#ffdb7c` |
| Send a Signal | blue `#5a7ee0` | light blue `#aecdff` | pink `#ffb6d6` |

## Spacing

Multiples of 4: `--g1` 4, `--g2` 8, `--g3` 12, `--g4` 16, `--g5` 24, and `--g6` 20 to 56px (the gap between columns). Card content sits `--g5` from the edge on laptops, and about `--g4` on phones and short laptop screens.

The layout changes at widths of 1100, 960, 560, 374, and 350px, and on laptops with short screens (820px tall or less).

## Shape

- **Corners:** `--r1` 14px buttons, `--r2` 18px panels, `--r3` 24px large cards, `--r4` pills.
- **Shadows:** `--s1` small objects, `--s2` cards. Cards and panels use no other shadows.

## Components

| Component | Rule |
|---|---|
| Main button (`.btn.pri`, `.cta`) | flat `--e`, gold line, yellow circle with an icon, at least 44px tall |
| Second button (`.btn.sec2`) | pearl white with a `--line` border |
| Quiet button (`.copy`) | `--bar` with a cream border |
| Contact in the top bar | the only button that is fully yellow |
| Hover | rises 2 to 4px |
| Keyboard focus | 3px `--focus` ring, 4px away |
| Title board | pin on the left, lettering inside the board, a small ribbon with the competition name right below it; the right end is different for every theme |
| Mission card | question, three steps, three findings, tools, buttons |
| Window | a real dashboard screenshot, clickable as a whole, topped with a hexagonal badge that shows the project theme |
| Coursework badge | the pin breaks out of the card’s top edge, and the whole card links to its repo |

The site has no forms or disabled buttons. If it gets some, add their rules here.

## Enamel pins

Every badge, board emblem, menu icon, and stop on the 2026 Trail uses one of the 33 pins in `img/pin/`. They are drawn in `tools/pin-*.js`.

1. **Flat color.** No gradients, shine, or glow.
2. **Metal lines in `#c9a76c`** separate every shape, with the same thickness across the pin.
3. **A dark frame, then a cream band,** then the picture inside.
4. **One large, bright main object** and one accent color. Everything else belongs to the same color family. On the title boards, the accent follows the table in “Title board ornaments”.
5. **Something always breaks out of the frame** (a ribbon, an animal, a leaf), so the outline never looks stiff.
6. **The picture tells the story of the assignment,** not a generic icon. Examples: a koi for Poisson regression (*poisson* is French for fish), a beehive for Artificial Bee Colony, and masks marked 1 and 0 for dummy variables.

Icons of about 50px use the versions in `img/pin/kecil/`, with thicker lines and without the dots and fine lines.

## Small props

The small objects in the backgrounds, boards, and window frames (clouds, lanterns, books, paper, paw prints, planets, stars) belong to the same family as the pins. They are drawn in `js/deco.js`, under the comment “benda kecil gaya pin”.

1. **Flat color:** a base, one shade, and one highlight. No gradients or gloss.
2. **One gold line, `#c9a76c`.** It has the same thickness on every object and only gets slightly thinner when an object is scaled down. Clouds use a line in their own color.
3. **Only light sources glow:** lanterns, sky lanterns, and meteors.
4. **Anything that hangs has something to hang from.** The lanterns on the Lumen window, for example, hang from iron arms.
5. **Fine grain is only for large areas** (boards, hills, background clouds, leaves), never for small objects.

## Other artwork

- The scenery, characters, and boards are drawn in SVG code. The pine leaves in `img/aset/` were retouched by Dara in Figma, and the clouds there come from `tools/bikin-awan.js`. Line icons on buttons come from `ui()` in `app.js`. No emoji.
- The only pictures that aren’t drawings are the dashboard screenshots (1200×750, WebP, inside the windows) and one SOM chart on the featured badge. They keep the language of the original app.
- **Avatar:** the head is half the total height, with short arms and small, straight legs. The hair is long and layered with parted bangs: the top layer is rounded and tucks into the cheeks and neck, and the long part flicks outward. The bunny ears grow from the headset band, so they read as one object. The ring-shaped hair highlight is Dara’s own Figma edit, so it stays as it is. The home icon and favicon use the same head (`img/ikon-dara.*`).
- **Ornaments rest on or hang from something.** Nothing floats without a reason. The constellations on the home screen are real: Lepus, the hare, and Crux, called Gubug Penceng in Javanese.
- **Stars never sit behind text.** `scene.js` reads where the text is and keeps that area clear, because a small dot is easily mistaken for a comma.
- **The ending:** Merapi and Merbabu above a sea of clouds, with the Milky Way behind them. Hearts rise from Merapi’s crater because the section is called “Send a Signal”.
- Movement is limited to sliding, turning, scaling, and fading. Visitors who ask for reduced motion see a still version.
