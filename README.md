# Triple I Metal — Website

Website for **Triple I Metal** — steel fabrication & installation, Houston TX.
Plain HTML + CSS, hosted for free with **GitHub Pages**.

## How to update the website

Everything can be edited directly on github.com — no software needed.
Each change you save (**Commit changes**) goes live in about 1 minute.

### 1. Company details (phone, WhatsApp, email, address, hours, social links)
Open **`js/config.js`** → click the ✏️ pencil → change the text between the quotes → **Commit changes**.
Every page updates automatically. Leave a value empty (`""`) to hide it.

### 2. Photos
Upload photos into the **`images`** folder with these exact names
(**Add file → Upload files**). Use `.jpg`, ideally under 500 KB each.

| File name | Where it appears |
|---|---|
| `logo.png` | Logo (header, footer, browser tab) |
| `founder.jpg` | Founder & CEO photo (square) in the "Founder" section |
| `hero-1.jpg` … `hero-7.jpg` | Homepage – the 7 big sliding photos (wide, about 1920 × 1080). Their headlines are in `index.html` (search for `HERO SLIDER`) |
| `project-1.jpg` … `project-18.jpg` | Projects page (1–8 also show on the homepage) |
| `service-1.jpg` … `service-4.jpg` | Services – appear when hovering each service (1 Fences, 2 Gates, 3 Canopies, 4 Stairs), and as the banner of each service page |
| `gallery/fences/`, `gallery/gates/`, `gallery/canopies/`, `gallery/stairs/` | The photos shown on each service's page (`fences.html`, `gates.html`, `canopies.html`, `stairs.html`). To add a photo, put it in the folder and copy one `<div class="proj">` line in that page, changing the file name. The `thumbs/` folders hold small preview copies so pages load fast; they're optional (a missing preview falls back to the full photo) |
| `band.jpg` | Dark photo strip "Have a project in mind?" |
| `banner-projects.jpg` | Top of the Projects page |

Until a photo is uploaded, a dark steel-coloured block is shown instead.
To replace a photo, upload a new one with the same name.

### 3. Projects (titles and categories)
Open **`projects.html`** and find the project line, for example:

```html
<div class="proj" data-cat="gates"><div class="ph"><img src="images/project-1.jpg" alt=""></div><h4>Ornamental Driveway Gate</h4><span>Gates · Houston, TX</span></div>
```

- Title is between `<h4>` and `</h4>`, the small line under it between `<span>` and `</span>`.
- `data-cat` is the filter: `fences`, `gates`, `canopies` or `stairs`.
- To **add** a project: copy a whole line, paste it under the others, and change the photo name (e.g. `project-19.jpg`).
- The homepage "Latest Projects" slider is in `index.html` (search for `Latest Projects`).

### 4. Any other text
Open `index.html` (homepage) or `projects.html`, press **Ctrl/Cmd + F** in the editor
to find the sentence, change it and commit.

### 5. Colours
At the top of `css/style.css`: `--ink` is the charcoal colour, `--accent` the small orange highlight.

## Files

```
index.html        Homepage
projects.html     Projects gallery
css/style.css     Design (colours, fonts, layout)
js/config.js      ← company details
js/main.js        Slider, menu, gallery, contact form behaviour
images/           ← logo and photos
```

The contact form opens WhatsApp with the customer's request already written
(or their email app if the WhatsApp number in `config.js` is empty).

## Search engines (SEO)
- Each page has its own title and Google description in the `<head>` (look for `<title>` and `<meta name="description">`).
- `index.html` also has a block of business details for Google (`<script type="application/ld+json">`): name, address, phone, services. Update it if those change.
- `sitemap.xml` lists every page. If you add a page, add a line for it. If the site moves to your own domain (e.g. tripleimetal.com), replace `https://amerhabi37.github.io/triple-i-metal/` with the new address in `sitemap.xml`, `robots.txt` and the `<!-- SEO -->` blocks.
