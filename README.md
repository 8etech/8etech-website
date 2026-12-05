# 8eTech website

Static source for [8etech.com](https://8etech.com/), the 8eTech studio showcase and the [Cords product page](https://8etech.com/cords/). Both pages use plain HTML, CSS, and JavaScript with no build step or runtime dependencies. The Cords repository owns its documentation, setup instructions, issues, and release history.

## Local preview

Open [index.html](index.html) directly for a quick preview. Both pages use relative paths for local assets and navigation. Use a local HTTP server to test shared theme persistence and the production-style URLs. From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/) and [Cords](http://127.0.0.1:8000/cords/) on that origin. Check both at desktop and mobile widths. Tab through the skip link, navigation, theme switch, and resource links. Press Space on the theme switch, then navigate between pages and reload to verify persistence. Remove the `8etech-theme` local storage key and reload to test the browser preference again.

## Website files

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Studio homepage, Work, and About |
| [cords/index.html](cords/index.html) | Cords overview, development status, and repository links |
| [style.css](style.css), [theme.js](theme.js), [art.js](art.js) | Shared styling, theme preference, and cable illustration |
| [assets/](assets/) | Wordmarks, monogram, favicon, and endorsements from the 8eTech brand kit |
| [8etech-social-card.png](8etech-social-card.png) | Studio social card |
| [cords-social-card-v1.png](cords-social-card-v1.png) | Cords social card |

Add future public products as sibling articles in the homepage Work section. Keep the shared header, footer, and theme controls in sync across both HTML files. When changing the stylesheet, update its `?v=` value on both pages. If changing a theme background, update both pages’ `theme-color` tags and the matching values in `theme.js`.

## Nginx deployment

Copy both HTML files, the shared CSS and JavaScript files, the `assets/` directory, and both social card PNGs into the existing Nginx document root. Preserve paths and capitalization. The normal `index index.html;` directive serves `cords/index.html` at `/cords/`. Requests to `/cords` should redirect to `/cords/`. The existing `8eTech.svg` can remain at the root for compatibility with direct links.

## Social link previews

Each page declares its own canonical URL, Open Graph tags, and X large-image card in the HTML head. Each image is a 1200 × 630 PNG fetched from its own public HTTPS URL. If replacing a card, use a new image filename and update both image tags, alt text, and any changed dimensions or MIME type.

After deployment, check both page URLs and both image URLs without authentication.

```sh
curl -fsSI https://8etech.com/
curl -fsSI https://8etech.com/cords/
curl -fsSI https://8etech.com/8etech-social-card.png
curl -fsSI https://8etech.com/cords-social-card-v1.png
```

Expect HTTP 200 with `text/html` for the pages and `image/png` for the artwork. Check the public URLs in a platform preview or debugger to confirm the crawler can reach them and shows the right card. Existing posts may use cached previews.

## License

The website code is available under the [MIT License](LICENSE). The original studio social card and the brand artwork are from the [8eTech logo kit](https://pubcode.archuser.org/8etech/logos), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
