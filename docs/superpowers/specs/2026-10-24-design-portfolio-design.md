# design.willie.page

Status: draft for Willie's review, 2026-10-24. The prototype at
https://claude.ai/artifact/1U1N5R6rNH5WhEPhDdUhwF is the reference for
everything below.

design.willie.page is Willie's personal design portfolio. It goes deeper than
willie.page, and part of it is a playground. hypertext.studio stays the
client-facing practice, so this site is for people who care about craft, and
for Willie.

It must never read as a copy of willie.page. Warmth is the only thing it
inherits. Its surface, chrome, labels and layout are its own, and nothing from
willie.page's palette, top bar or navigation appears here.

The site opens on a studio table. Every project lies on it as the real
objects a designer would present: apps running on a laptop, phone or tablet,
and brands as prints, business cards, stickers, paint chips and posters. The
first frame shows the whole table, so the visitor sees all the work at once
and can lean in to any piece.

## Decisions

| Question                | Decision                                                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------- |
| First impression        | The whole table, centered, on every screen wider than a phone. A phone opens on the first lead with neighbors in view |
| What the site organizes | Projects, not websites. Each project is a small composition of objects                                                |
| Presentation            | Real mockups only: device frames for apps, physical objects for brands. Never a bare screenshot on the table          |
| Emphasis                | One `weight` per project (`lead`, `feature`, `note`). Every project is a peer; weight sets size, not position         |
| Places                  | Work (the table) and Playground (a cutting mat). The name in the dock returns to the table                            |
| willie.page             | One `note`, never prioritized                                                                                         |
| Mark                    | One-color white cube in the dark dock (`williecubed-cube-white-small` up to 48px). Flat, with clear space             |
| Type                    | Atkinson Hyperlegible Next for everything a person reads. Mono only for live readouts (zoom, a sound's length)        |
| Motion                  | One opening move, then motion only from content changing state. Every motion has a reduced-motion fallback            |
| Stack                   | Astro with React TSX islands, its own repository, deployed to Vercel at design.willie.page                            |
| Instructional copy      | None. The table explains itself through how it looks and responds                                                     |

## The table

### Surface and light

The table is a warm putty surface (`#d8cbb8`) under one soft light from the
top left: brighter near the top left, falling off toward the edges. A fine
grain sits over the whole view like film, so devices, paper and table read as
one photograph. There is no grid or dot pattern.

Every shadow falls down and to the right, and its length says how far the
object stands off the table:

| Object         | Rest                                    | Lifted (pointed at)                      |
| -------------- | --------------------------------------- | ---------------------------------------- |
| Paper and card | Tight contact shadow, 18 units of blur  | Contact shadow plus 44 units of ambient  |
| Device         | Contact shadow plus 70 units of ambient | Contact shadow plus 110 units of ambient |

Shadows are set in world units, so they shrink with zoom the way a photo's
would.

### Objects

Devices are never drawn. Each is an official product cutout with the screen
placed in its measured opening: Apple Design Resources bezels (MacBook Pro 14″,
Studio Display, iPad Pro 11″, iPhone 17) and Google's Pixel 9 frame from the
Android SDK for Android apps. Shadows sit on boxes traced from each cutout's
measured silhouette. Every capture goes in a frame of exactly its own shape,
never cropped to fit: when shapes differ, the capture is retaken at the frame's
size or moved to a frame that matches (Curfew's 20:9 alarm sits on a Pixel 8,
Docket's 9:19.5 welcome on a Pixel 9). Browser chrome is sized in the captured
page's own pixels (a 52 px Safari toolbar over a 1440 px page). Paper objects are built in HTML and CSS, with 1em equal to
1% of their width.

| Object     | Used for                                       | Build                                                                        |
| ---------- | ---------------------------------------------- | ---------------------------------------------------------------------------- |
| Laptop     | One Mac app per table                          | Dark bezel, aluminum rim, camera, wider aluminum base with a thumb notch     |
| Display    | Desktop and web apps                           | Thin black bezel in an aluminum frame, tapered stand and foot                |
| Phone      | Android apps                                   | Rounded body, metal rim, punch-hole camera, side button                      |
| Tablet     | Tablet and canvas views                        | Thin bezel, metal rim, camera on the long edge                               |
| Print      | Brand artwork                                  | Paper with a light sheen                                                     |
| Browser    | A web project, chosen case by case for variety | A Safari window with the project's real address; never an invented URL       |
| Proof      | A screen printed for review                    | The screen printed with a margin and taped down, like a crit wall            |
| Card       | Business cards                                 | Real mark and type on card stock, a second card face down beneath            |
| Sticker    | Marks and app icons                            | Die-cut white border, round or squircle                                      |
| Paint chip | Brand palettes                                 | A strip of the brand's colors                                                |
| Poster     | Brand art                                      | Printed art with the studio name                                             |
| Icon proof | A set of app icons                             | The icons in a row on a card                                                 |
| Sound card | Ada's earcons                                  | One row per earcon: name, length, waveform measured from the file. Tap plays |

Screens get a faint glass sheen. Every screen image declares a focal point, so
its crop keeps what matters in frame.

A screen only shows real, designed work. Development captures, lock screens
and stock system screens never go in a frame; when a project has no capture
for a device, it uses a different object.

Every image is looked at full size before it is placed, and each object is
chosen for what the image is: a Mac lockout belongs on a laptop, a phone
capture on a phone, a cropped window on a taped proof. The table never shows
the same device more than twice, and no project is only screens.

### A project's composition

A project is a list of objects with positions, sizes and small rotations,
authored per project like a photographer arranging a shot. The first object is
the key: it is what opens the case study and what carries into it.

- Devices lie flat; paper and phones may turn up to 8°.
- Objects overlap within their own composition and never touch another
  project's.
- A paper label rides on the key's top-left corner: a square in the project's
  color and the title. Pointing at the project, or a first tap, opens the
  label to show the org and the project's one line.
- The label is counter-scaled, so it reads at any zoom.
- The label's line is laid out at its final width the whole time, so it never
  rewraps. Opening, the label grows and then the line fades in; closing, the
  line fades out and then the label shrinks. Nothing is clipped mid-line.

### Arranging the table

Compositions are placed by one deterministic layout, so adding or reweighting a
project reflows the table without hand placement:

1. Order projects: leads, then features, then notes, each group in the order
   Willie lists them.
2. The first lead sits at the center.
3. Each next project casts rays from the center at 48 angles, takes the first
   spot on each ray that keeps 110 units clear of everything placed, and keeps
   the spot nearest the center (a note keeps the spot nearest the outer ring).
   A seeded jitter on the score keeps the result from looking formulaic.
4. The rays are stretched to the window's shape: wider than tall for landscape
   windows, taller than wide for portrait ones.

The seed is the project's id plus the window's shape, so the table is the
same on every visit.

### Home view and zoom

| Window              | Home view                                                                          |
| ------------------- | ---------------------------------------------------------------------------------- |
| Phone (< 600)       | The first lead's key at 80% of the width, neighbors cropped at the edges           |
| Portrait tablet     | The whole table at up to 116% of its fitted size, so the sides bleed off the edges |
| Landscape and wider | The whole table, fitted and centered between the top and the dock                  |

Zoom runs from 10% to 240% and always moves toward the pointer or the center.

## The dock

The dock is the only chrome: a dark bar centered at the bottom, holding the
white cube and Willie's name (opens About), a Work / Playground switch,
and on screens wider than a phone the zoom controls (show everything, out,
level, in). On a phone it holds only the name and the switch, and pinch zooms.
Nothing sits at the top of the screen.

In a case study the same dock stays on top of the page and gains a back
arrow in front; the zoom controls leave, and on a phone the name text gives
way to the cube alone so the dock fits. There is no separate close button.

## Motion

### The opening

On the first visit in a session, and only when reduced motion is off, the
table paints 6% closer than the home view and settles out to it over 1100ms,
while the compositions arrive from the center outward, each drifting in from
40 units, with a delay that grows with distance. Any touch, scroll, key press
or click ends the opening at once. With reduced motion on, or on later visits
in the session, the page paints at the home view.

### Moving around

- The table is one transformed layer. Pan and zoom write its transform once
  per animation frame and never re-render the page.
- Input matches Figma with scroll-wheel zoom on: a mouse wheel zooms toward
  the pointer and Shift+wheel pans sideways; trackpad scroll pans; pinch and
  ⌘/Ctrl+scroll zoom. Left, middle or right button drags pan. Arrow keys pan;
  `+`, `-`, ⌘+ and ⌘− zoom; Shift+1 shows everything; Shift+0 goes to 100%.

### Pointing and opening

- Hover or keyboard focus lifts the whole composition off the table: every
  object moves up and left by a few units and takes its lifted shadow. The
  rest of the table dims as if the light lowered (darker, desaturated), with
  no blur.
- Press scales an object to 0.99.
- On touch, the first tap previews a composition and the second opens it; a
  tap on empty table clears the preview. Tapping an earcon plays it at once.
- Opening carries the key object into the case study with a shared-element
  transition; closing carries it back.

The easing is `cubic-bezier(.2,.8,.2,1)`.

## Pages

| Page                        | Purpose                                                                                                                                                                                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Work (`/`)                  | The table                                                                                                                                                                                                                                             |
| Case study (`/work/<slug>`) | The key object large on the table, then the title and line, then the composition's other objects. The dock stays, with a back arrow in front of it. No metadata rows; long-form MDX in Willie's words comes later                                     |
| Playground (`/play`)        | A cutting mat of experiments and studies. The experiments on the table fly between the two places                                                                                                                                                     |
| About (`/about`)            | Opens from the name in the dock: Willie's brand kit on the table (name lockup, white cube, a type specimen), then his own words from willie.page, what he is working on (each opens its project), links out, and hello@willie.page with a copy button |

\1
Project lines come from Willie's own copy on willie.page (`lib/home/ventures.ts`), so the portfolio and his site describe each project the same way.

One MDX file per project in a `work` content collection, validated by schema:

| Field    | Type                          | Meaning                                                                         |
| -------- | ----------------------------- | ------------------------------------------------------------------------------- |
| `title`  | string                        | Project name                                                                    |
| `line`   | string, optional              | One line about the project in Willie's words; left out when he hasn't given one |
| `org`    | string, optional              | The company or studio it belongs to                                             |
| `weight` | `lead` \| `feature` \| `note` | How much space it gets                                                          |
| `color`  | hex                           | The project's own color, on its label and its page                              |
| `scene`  | list of objects               | Kind, position, width, rotation, and its image or content                       |
| `draft`  | boolean                       | Hidden from the table                                                           |

Every sentence on the site is Willie's own words, taken from what he has
written or said. The site never shows placeholder text: a field Willie has not
filled is left out.

## Projects so far

| Project                       | Weight    | Org                           | Objects                                                                                                      |
| ----------------------------- | --------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Ada                           | `lead`    | Lovelace                      | Phone assembled from Ada's phone mockups, taped proof of a session, sound card, mark sticker                 |
| Curfew                        | `lead`    | Hypertext Studio              | MacBook Pro with the Mac lockout, Pixel 8 with the alarm, taped proof of the Schedule window, icon proof     |
| Docket                        | `lead`    | Hypertext Studio              | Safari window with Today, Pixel 9 with the Android welcome, app icon sticker                                 |
| Athena                        | `feature` | Hypertext Studio              | Safari window at clearthedocket.com with the plan Athena proposes                                            |
| Reasonable Tech               | `feature` |                               | Print, business cards, mark sticker, paint chip                                                              |
| Hypertext Studio              | `feature` |                               | Taped proof of the site, ASCII poster, paint chip                                                            |
| willie.page                   | `note`    |                               | Studio Display with a 16:9 capture of the live site                                                          |
| LogDate                       | `feature` | Hypertext Studio              | Pixel 8 with the timeline, the On this day widget as a cutout, app icon sticker                              |
| Las Vegans for Better Transit | `feature` |                               | Studio Display with the home page, the social card as a print, logo sticker, paint chip of the brand palette |
| Week Without Driving          | `feature` | Las Vegans for Better Transit | iPhone with the live site, the story and square campaign banners as prints                                   |
| TransitMapper                 | `feature` | Las Vegans for Better Transit | MacBook Pro with the imported 39-route Las Vegas network, the social card as a print, app icon sticker       |

\1
Atlas (part of the Rebuilding America Project) joins once Willie is ready to show it.

## Performance

- Static HTML first: every composition renders as real HTML before
  JavaScript loads, so the home view paints with no script. The table island
  adds pan, zoom and the opening on top.
- The table island stays under 40 KB of JavaScript, compressed.
- Screen images are served at the size the current zoom needs, from responsive
  sources. Only images in or next to the viewport load.
- Largest contentful paint under 2.5 seconds on a mid-range phone.

## Accessibility

- The DOM is in reading order. Each composition's key object is a link and
  the only tab stop besides its earcons; focusing one pans it into view.
- A screen reader reads the table as a list of projects, each a link to its
  case study.
- Text meets 4.5:1 contrast on labels, the dock and case studies.
- Reduced motion removes the opening, the camera easing and the lift, and keeps
  only opacity changes.

## Verification

Before any version is shown to Willie, each of these is opened at its real
size and looked at one screen at a time, at the home view and zoomed in on a
composition:

| Device          | Viewport   |
| --------------- | ---------- |
| iPhone          | 390 × 844  |
| iPad, portrait  | 834 × 1194 |
| iPad, landscape | 1194 × 834 |
| Laptop          | 1440 × 900 |

The check covers: the first frame shows the table, not one project (a phone
shows the first lead with its neighbors); every screen shows real work;
nothing overlaps another project; the dock fits; no horizontal page scroll;
hover, focus, first tap, earcon playback, open and back all behave as above;
reduced motion is static. Before showing, put the table next to willie.page
and remove anything that reads as the same site.

## Open questions

- Ada's phone screen is assembled from the task-line and phone decision-card
  mockups in `lovelace-apple/docs/design`; the shipped iOS app is still a stock
  chat. Docket's Android client is an MVP capture screen, so only its welcome
  screen is shown. Curfew has no iPad-optimized build yet, so it shows only Mac and Android until one exists.
  \1- Also left out: photos of real people (LVBT members, LogDate's landing photos), the national Week Without Driving mark, TransitMapper's development captures (FPS overlay, test checklist), and LogDate's test-reference screens. TransitMapper was captured live with its onboarding marked as seen.
- The Reasonable Tech business card is composed from the mark and Lora; Willie
  should confirm the wordmark and whether a card belongs in the case study.
- Ada's haptics exist only in code; the case study may need a recorded or drawn
  representation of them.
