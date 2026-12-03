# The Solar Expedition — cylinder web atlas

**Current project release: v39 (30 November 2026).** This folder holds the editable web source. In the local project workspace, the numbered offline release files, `The SolarExpedition_v39.html` and `The SolarExpedition_v39.zip`, are in `Cylinder/HTML`; they are not part of the GitHub Pages repository. The hosted copy lives in the separate `the-cylinder-solar-expedition` repository. The Hologram Box Capsule Edition is a separate project.

## What visitors can do

- Explore eight planets spaced around a flat 360° cylinder panorama. Select a planet to see its close-up, English or French description, NASA-linked measurements, and information panel. The Overview button returns to all eight planets.
- See up to four orbiting moons at once and choose any other catalogue moon from the searchable library. Selecting one opens a moon close-up and information panel; the Planet button returns to its parent planet. The runtime catalogue has **456 moons**: Earth 1, Mars 2, Jupiter 115, Saturn 293, Uranus 29, and Neptune 16. Mercury and Venus have none.
- Open “What am I seeing?” on planet and moon close-ups. Planet pages also have a Scale moment comparing equatorial diameter with Earth. Image status and NASA source links appear in the panel.
- Select the astronaut, spacecraft, or space station to open a bilingual learning guide. Each guide starts with its title and introduction; selecting a topic opens that topic's text, NASA images where available, and source links. The three decorative figures are artistic illustrations, not models of a particular mission or person.
- Choose English narration (Anna or Charles) or French narration (Estelle), turn narration on or off, and replay the current selection. The 1,467 MP3 recordings cover the overview, planets, catalogue moons, learning moments, and guide topics. Ambient music is enabled by default and ducks during speech. Browsers may delay sound until the first visitor interaction.

The planet textures rotate and the first four moon markers move on illustrative orbit tracks. Saturn and Uranus have rings. The astronaut, spacecraft, and station move in the background; during close-ups, the other planets stay in their overview positions as subdued, slightly blurred landmarks. Planet and moon sizes, distances, and orbital speeds are illustrative, not a scale simulation.

## Current cylinder presentation

Use the same URL in a normal browser and in Igloo: **`https://tchibajs.github.io/the-cylinder-solar-expedition/`**. The page selects desktop layout at ordinary screen sizes and cylinder layout when the WebView has the venue's very wide 10876 × 999 viewport. The plain URL is the intended permanent Igloo link. The `?projection=1` option remains available only for manual troubleshooting if a future Igloo setup reports the wrong viewport size; it is not part of normal use.

The Igloo WebView has been tested as a flat panorama at about **10876 × 999 pixels**. Its controls can be operated with the Igloo tablet's Cast Mouse. This web version does not need Unity, the Igloo Unity Toolkit, Spout, or a Windows executable. Keep the WebView as a flat panoramic strip unless a different mapping is deliberately tested in the room.

**v26 performance work:** moon markers now use transforms during animation, dimmed background globes stop spinning, and the page uses smaller display copies of the original planet and star images. The original image files remain in `assets/`.

**v27 background trial:** a uniform-colour star background was tested on the cylinder, but it looked worse and has been removed.

**v28 website layout fix:** the root GitHub Pages URL no longer forces cylinder mode on every visitor. The same plain URL selects the desktop or cylinder view from the actual viewport shape.

**v29 cache fix:** the page requests `app.js?v=29`. GitHub Pages had published the v28 layout code, but an older cached script still made the live root URL look squeezed. Update this query version whenever `app.js` changes in a future release.

**v30 background restoration:** the earlier tiled star background is back. The website requests `styles.css?v=30` so the restored image reaches browsers that cached the trial stylesheet. Update this query version whenever `styles.css` changes in a future release.

**v31 detail panels:** planet, moon, and learning panels grow downward to show their selected information while keeping their narrow width cap. The moon library shows eight names per page and remains searchable. Long content tightens spacing before any fallback scrolling. The website requests `app.js?v=31` and `styles.css?v=31`.

**v32 cylinder grouping:** the selected planet, moon, or craft and its information panel sit beside each other. The button follows the panel height and stays centered directly below it. Saturn and Uranus focus images are sized to keep their rings clear of the panel. The website requests `app.js?v=32` and `styles.css?v=32`.

**v33 rotation timing:** each planet has its own texture animation duration and phase. The eight textures no longer restart together on a 55-second cycle, reducing the periodic visual hitch reported on the cylinder. The website requests `app.js?v=33` and `styles.css?v=33`.

**v34 music playback:** the ambient theme is included as `audio/ambient-loop.wav` and played by a browser audio element, as narration is. The page attempts automatic playback; if Igloo blocks it, the music icon or the first visitor interaction retries it. Narration lowers music volume. The website requests `music.js?v=34`.

**v35 star field:** the bright white and blue star overlay from the earlier high-contrast version is restored above the original star image. The website requests `styles.css?v=35`. The roughly one-minute glitch reported on the physical cylinder remains unisolated; the v33 rotation timing change was not sufficient.

**v36 v25 background:** restored the exact v25 star photograph and focus brightness, and removed the artificial white and blue dot overlay. The website requests `styles.css?v=36`. The physical cylinder glitch remains unisolated.

**v37 cylinder star field:** the original photograph is shown at full opacity with more brightness, contrast, and color, and a softer vignette. This reveals more faint stars and the Milky Way. Focus views use a quieter treatment. No artificial dots were added. The website requests `styles.css?v=37`.

**v38 overview contrast:** removed the darkening overlay from the cylinder overview. A subtle dark layer appears only in planet, moon, and craft focus views to keep the selected content readable. The website requests `styles.css?v=38`.

**v39 continuous cylinder background:** the star photograph is displayed once across the full cylinder width instead of repeating about five times. This removes image repeat boundaries and repeated bright/dark vertical bands. The photograph remains undistorted; a centered horizontal crop is used for the wide display. The periodic brief flicker was not isolated from the supplied recordings and still needs a physical check. The website requests `styles.css?v=39`.

## Publish and refresh

The hosted site is built from the **root of the `main` branch** of the separate `the-cylinder-solar-expedition` repository. After editing this source, copy the changed site files into that repository, commit and push from GitHub Desktop, wait for GitHub Pages to publish, then refresh the existing Igloo WebView at the plain URL above. If Igloo still shows older content, use a full reload or clear that WebView's cache. The GitHub repository contains the site source and does **not** contain a numbered `v39` HTML file; the current release number is recorded here and in the local workspace's `Cylinder/HTML/RELEASE.md`. The local `Cylinder/HTML/site/dist` directory is an older prototype, not the GitHub Pages source; do not publish it.

For an offline handoff, use `The SolarExpedition_v39.html` from the parent folder. It embeds visuals and narration in one file. The ZIP contains the editable source and supporting files. The source site needs its `assets`, `audio`, and `data` folders alongside `index.html`.

## Main files and sources

- `index.html`, `styles.css`, `app.js`, `music.js`: page, layout, interaction, and ambient music playback.
- `data/catalogue.js`: **runtime** NASA-backed planet and moon catalogue. `data/catalogue.json` is now synchronized as an editable copy. After changing the runtime catalogue, run `sync_catalogue_json.py` from the parent `HTML` folder to refresh both JSON copies.
- `data/craft_guides.js`, `data/craft_visuals.js`, `assets/craft/`: guide text, visual records, and images.
- `assets/display/`: optimized planet textures and the restored tiled `Stars.jpg` background. Original images remain in `assets/`.
- `assets/moons/photos/`: 35 NASA-linked moon images in the runtime catalogue, including the mapped Earth Moon. Some source photographs have low native resolution; moons without a verified image use a neutral model.
- `audio/narration/`: 1,467 narration clips. The hosted page requests clips as needed; the standalone HTML embeds them all.

Planet measurements and summaries, moon catalogue records, image provenance, and their limits are described in the parent `NASA_SOURCES.md`. The narration generation workflow is in `NARRATION.md`. French text is a translation of the sourced English material. External NASA links require an internet connection; the core exhibit and local audio do not.
