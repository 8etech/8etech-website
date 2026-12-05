# 8eTech website

Source for [8etech.com](https://8etech.com/), the homepage of 8eTech and its featured project, Cords. The site runs on static HTML, CSS, and JavaScript with no build step or runtime dependencies.

## Local preview

From the repository root, start a local HTTP server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Using HTTP gives the theme switch a consistent browser origin for saving its preference.

## Where to make changes

| File | What it controls |
| --- | --- |
| [index.html](index.html) | Homepage copy, Cords and About sections, navigation, and page metadata |
| [style.css](style.css) | Responsive layout, light and dark palettes, and theme switch styling |
| [theme.js](theme.js) | Saved theme preference, switch behavior, and browser theme colors |
| [art.js](art.js) | Canvas artwork in the hero section |
| [8eTech.svg](8eTech.svg) | Wordmark used in the header and footer |
| [8etech-social-card.png](8etech-social-card.png) | Social link preview image |

### Appearance

The site follows the browser's light or dark preference until a visitor uses the header switch. The switch saves an override in local storage under `8etech-theme`. To test the automatic behavior again, remove that key in browser developer tools and reload. Test keyboard interaction with Tab and Space, then reload to check that the override persists.

If you change the page background colors, update the corresponding `theme-color` values in `index.html` and `theme.js` so the browser chrome matches the page.

### Social link previews

Open Graph and X card tags live in the `<head>` of `index.html`. Keep their titles, descriptions, and image alt text in sync. If you replace the social card, update both image URLs and the Open Graph dimensions and MIME type as needed. The current card is a 1200 × 630 PNG. Use a publicly reachable HTTPS image URL because preview crawlers fetch it separately from the page.

## Deployment

Serve these files together from the Nginx document root for `8etech.com`, preserving their names and capitalization.

```text
index.html
style.css
theme.js
art.js
8eTech.svg
8etech-social-card.png
```

When changing `style.css`, increment the `?v=` value on its link in `index.html` so browsers request the updated stylesheet. Deploy the stylesheet and HTML together.

After deployment, check the live homepage at desktop and mobile widths, verify the theme switch, and confirm that the preview image is served as a PNG.

```sh
curl -fsSI https://8etech.com/8etech-social-card.png
```

Expect an HTTP 200 response with `Content-Type: image/png`. Social platforms can cache previews independently of your web server, so an existing preview may take time to refresh.

## License

The website code is available under the [MIT License](LICENSE). The social preview image is the original dark card from the [8eTech logo kit](https://pubcode.archuser.org/8etech/logos), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
