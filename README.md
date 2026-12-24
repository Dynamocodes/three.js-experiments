# Revontulet: a low-poly Lapland night

A live three.js scene used as a website background: a snowy Finnish lake
under the northern lights, with a log cabin, a lakeside sauna, a pier, crown-snow forest,
falling snow and ambient sound. Moving the mouse shifts the camera slightly,
so the 3D depth gives parallax for free.

Built with Vite, TypeScript and three.js. No framework: `createLandscape()`
mounts on any canvas and returns `dispose()`, so it drops into React, Next.js
or plain HTML.

## Running it

```bash
npm install
```

```bash
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload. |
| `npm run typecheck` | TypeScript check (strict), no output files. |
| `npm run build` | Type-check, then build to `dist/`. |
| `npm run preview` | Serve the built `dist/` locally. |

In development, `landscape` and `ambience` are on `window` for poking at
things from the console, e.g. `landscape.aurora.heading = 0.3` or
`ambience.wolves()`.

## Portfolio navigation

Choose **Unlock** to reveal the avatar and simulated password, then enter the desktop.
No password is required. The dock switches sections. Use the lock beside the
sound toggle to return to the landscape, then unlock to resume your workspace.
Append a fragment from the table to the site URL to open a section directly.

| Dock section | URL fragment | Terminal command | Contents |
| --- | --- | --- | --- |
| Desktop | `#desktop` | `desktop` | Profile terminal and selected widgets |
| Editor | `#editor` | `details` | Experience and project files |
| Projects | `#projects` | `projects` | Browse project folders in grid or list view |
| Experience | `#work` | `work` | Employment history |
| Education | `#education` | `education` | Schools and qualifications |
| Tech stack | `#stack` | `stack` | Tools, frameworks and spoken languages |
| About & contact | `#contact` | `contact` | Bio, interests, email, GitHub and LinkedIn |

The project explorer and each project folder in the editor sort projects by start date, newest first.
Select a project to see its animation and details alongside the files.
Use the arrow keys to browse or press **/** to search by name, organization
or category. **Escape** closes search or details before returning to the desktop.
It also closes dialogs and restores the expanded terminal.
Type `help` in the terminal for commands or `settings` to choose widgets,
column order, accent color and motion. All widgets are on by default.
Education lists every school beside Experience. **Details** opens the
full education history. Tech stack sits directly below Featured projects.
The browser remembers your preferences.

Scroll down from Overview to open Editor, or up from Editor to return to
Overview. In a long page, file or file tree, reach the edge first and then
scroll again. You can also use the side dock or **Alt+Down** and **Alt+Up**.

The editor opens both professional and personal project folders by default. Academic
projects appear under personal. Open a file from the tree, an employer name
or a project’s **Open in editor** link. Press **/** to
search and **Enter** to open the first match. Copy the address to link to a
specific file, for example `#editor/projects/galileo.md`.

**Edit** and **Preview** work on temporary drafts in the current tab.
Reloading discards them. To change the site, edit the Markdown bodies in
[src/profile/notes](src/profile/notes). Filenames match the record ID after
the first hyphen. The editor adds titles, dates and related links at runtime.
Use a short opening sentence, then one `- ` bullet per fact. The preview
supports `##` subheadings, `**bold**` highlights and inline code.
It uses the profile summary for any new record without a Markdown file.

Edit [profile data](src/profile/data.ts) to change the content. The first
three projects appear on the desktop. Each project's ID selects its
[animated illustration](src/profile/artwork.ts).

### Framing the camera and placing the props

Two dev-only editors, each saving only its own file:

- **C: camera editor.** Frame the resting shot. **Save camera** writes
  `src/landscape/camera/framing.json`.
- **P: prop editor.** Move and turn the props: cabin, woodpile (it moves
  with the cabin), pier, snowman, sauna. **Save layout** writes
  `src/landscape/layout.json`. The camera flies freely here to get a good
  look, but that view is never saved; closing returns to the saved framing.

The buttons at the bottom left do the same. Pressing the other key switches
editor; the same key, **Close** or Esc closes it. Keys go by their place on
the keyboard, so on AZERTY they are Z Q S D and A E; the panel shows your
keyboard's letters.

| Input | Flying the camera | Selected prop (prop editor) |
| --- | --- | --- |
| Drag | Look around (turns in place) | Drag the prop: move it over the ground |
| Right-drag or Shift-drag | Slide sideways and up/down | (same) |
| Wheel | Move forward/back | (same) |
| W A S D (Z Q S D) | Move along the ground | Move it, as seen from the camera |
| Q E (A E) | Down/up | Turn it |
| Esc | Close | Let go of it |

Click a prop, or its name in the panel, to select it. Shift gives bigger
steps. After saving, the page reloads and each prop is grounded properly
again (the pier's snowdrift, for example, is rebuilt). **Revert** puts back
what that editor saved; closing drops unsaved prop moves. The editors and
their save endpoint (in `vite.config.ts`) only exist in development.

## Layout

```
index.html                 page: background canvas, placeholder content, sound button
src/
  main.ts                  page entry: mounts the scene, wires the sound button
  styles/main.css
  dev/devTools.ts          dev only: the editors' launcher, panel and saving
  dev/freeCamera.ts        dev only: the fly-through camera both editors use
  dev/cameraEditor.ts      dev only: camera editor (C), saves framing.json
  dev/propEditor.ts        dev only: prop editor (P), saves layout.json
  audio/ambience.ts        wind, owls, wolves (Web Audio)
  assets/                  drop-in models and sounds, see src/assets/README.md
  landscape/               the 3D scene
    index.ts               createLandscape(): builds the scene, runs the loop
    layout.json            where the props stand (written by the dev tool)
    palette.ts             scene colours
    types.ts               shared types (Terrain, Updatable, Circle)
    world/                 terrain, lake (mirror), sky dome and stars
    effects/               aurora, snowfall, shooting stars, chimney smoke
    props/                 placing things in the world: cabin + woodpile, sauna, pier, snowman, trees
    models/                standalone model builders: log cabin, sauna, woodpile, pier, snowman, snow trees, snow rocks
    interactions/          things the visitor can do: throw snowballs
    camera/                camera rig (pointer parallax, idle drift), default framing.json
    loaders/               GLB loading for drop-in models
    utils/                 seeded random, math helpers
docs/
  deferred/                experiments set aside, with write-ups
```

**`models/` vs `props/`:** a model builder makes an object at the origin and
knows nothing about the scene; it could be reused anywhere. A prop places a
model in this landscape: on the terrain, facing the camera, clear of other
things.

## Conventions

- **Deterministic:** everything random comes from a seeded generator
  (`utils/random.ts`), so the same seed always gives the same scene.
- **Grounding:** to sit something on the ground use `terrain.surfaceAt()`,
  the height of the triangle actually drawn. `heightAt()` is the smooth
  formula, which can be half a unit off on slopes.
- **Shaders** are inline GLSL strings next to the code that uses them.
- **Snowball hits:** give any object a `userData.onSnowballHit(point, normal)`
  function and it reacts when a snowball lands on it (the snowman wobbles).
  It also has to be one of the snowball `targets` in `landscape/index.ts`.
- **Performance:** no real-time shadows; repeated objects are instanced;
  rendering pauses when the tab is hidden; `prefers-reduced-motion` gets a
  single still frame.
