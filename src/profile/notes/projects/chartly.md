Chartly is a visual editor for Chart.js. Users change datasets, axes, styling and tooltip templates while watching the chart update.

## Generating controls from types

I used the `TypeScript Compiler API` to extract a schema from the chart library’s option types. A `React` component reads that schema and builds the corresponding controls.

## Keeping the preview responsive

The preview supports eight chart types. I grouped rapid changes so the chart redraws after a short pause in typing. The dataset editor preserves values when switching between lists, XY coordinates and JSON, including gaps in line charts.
