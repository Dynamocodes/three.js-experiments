Built a visual editor for **eight chart types** in `Chart.js`.

## Generating controls from types
- Read Chart.js option types with the `TypeScript Compiler API`.
- Turned the types into a schema to generate `React` controls.
- Previewed changes to multiple axes, dataset styles and tooltip templates.
- Debounced edits so a burst of keystrokes triggered just one redraw.

## Editing datasets
- Preserved values when switching between lists, XY and `JSON`.
- Preserved gaps in line charts when a dataset contained missing values.
