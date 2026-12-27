# AnkhC1.github.io

Portfolio site for Ankush Chanda, live at https://ankhc1.github.io.

Plain HTML/CSS with no build step; GitHub Pages serves the files as they are.

- `index.html`: home page with the project grid and filter tabs (`js/filter.js`)
- `projects/*.html`: one page per project (copy `projects/rover.html` as a template)
- `about.html`: bio
- `css/style.css`: all styles
- `assets/<project>/`: images and video for each project
- `resume.pdf`: resume linked from the nav (add it at the repo root)

## Adding a project
1. Put media in `assets/<project>/`.
2. Copy `projects/rover.html` to `projects/<project>.html` and edit it.
3. Copy a card in `index.html`'s `.grid`, set `href`, image, text and `data-category`
   (`senior-design`, `personal` or `coursework`).

## Changing the styles
Browsers keep an old copy of `css/style.css`. After editing it, raise the number in
`css/style.css?v=3` on every page so visitors get the new version.
