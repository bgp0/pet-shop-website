# The Wagging Tail — Pet Shop & Grooming Website

A pet shop and grooming-studio website with a filterable product catalogue, working basket and grooming price calculator — HTML, CSS and vanilla JavaScript, no dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/pet-shop-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![The Wagging Tail homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/pet-shop-website/**

## Overview

The Wagging Tail is a fictional pet shop and grooming studio ("for good boys, girls & cats"). The page combines a small e-commerce catalogue — products filterable by pet type, with a working basket that tracks count, total and a free-delivery threshold — with a grooming price calculator based on pet size and add-on treatments, and a booking form. Staff pets Biscuit and Miso front the hero.

## Features

- **Product catalogue** — 6 products rendered from JavaScript, filterable by Dogs / Cats / Small pets
- **Working basket** — "Add to basket" buttons update item count and total live, with button feedback ("Added ✓"), a clear-basket action, and a free-local-delivery message once the total passes $35 (showing how much more is needed below the threshold)
- **Grooming price calculator** — pet size select plus tick-box treatments (bath, nail trim, de-shedding, teeth, etc.) sum into an instant total
- **Hero** — staff-pet cards (Biscuit and Miso) and a free-nail-trim badge
- **Why-us cards** (natural first, gentle groomers, local delivery, rescue partners) and a **booking form** with validation and personalised confirmation
- **Fully responsive** — layouts adapt below a 900px breakpoint with a hamburger menu
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Catalogue + basket state** — products live in a JavaScript array; `renderProducts(filter)` rebuilds the grid per pet type and rebinds add buttons, while a `basket` array is the single source for `updateBasket()` count/total/threshold messaging
- **Grooming estimator** — `updateGroom()` sums the size base price and every checked treatment value on `change`, formatting with a `money()` helper
- **Playful palette** — coral, teal and gold on cream; pet visuals are CSS shapes and emoji-free illustrated cards

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
pet-shop-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Product filter, basket state, grooming calculator, booking form
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/pet-shop-website.git
cd pet-shop-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Filter products by Dogs, Cats or Small pets and add items to the basket — pass $35 for free local delivery.
2. Price a groom: pick your pet's size and tick treatments to see the total.
3. Book a grooming slot via the form.

## Roadmap

- [ ] Full checkout with delivery slots and payment
- [ ] Grooming appointment calendar with groomer choice
- [ ] Pet profiles with breed-specific recommendations
- [ ] Subscription boxes for food and treats

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

The Wagging Tail is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
