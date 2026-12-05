# CalorEase

A food-delivery prototype that puts **calories first**. Set a calorie budget, browse restaurants and meals with full nutrition info, and watch a progress bar fill up as you add items to your cart.

![Home page](docs/screenshots/home.jpg)

## Features

- **Calorie budget:** set a target with the `–` / `+` controls. The progress bar fills as meals are added, so you can see how much of your budget is left.
- **Restaurant and cuisine browsing:** recommended restaurants and cuisines, each showing its average calories.
- **Meal cards with nutrition:** every item lists calories, carbs, fats, protein and price, grouped into sandwiches, wraps, salads and drinks.
- **Live cart:** change quantities, and each line's calories and the running total update instantly.
- **Checkout:** carries your cart over and lets you choose a delivery address on an interactive OpenStreetMap map, with reverse geocoding through Nominatim.
- **Responsive layout** built with plain HTML, CSS and JavaScript, with no build step.

![Menu and cart](docs/screenshots/cart.jpg)

## Design process

CalorEase began as a UX project. I ran usability tests on the prototype and used what I learned to refine the flow from browsing meals to reviewing the cart. That shaped decisions like keeping the cart visible next to the menu and keeping the calorie budget visible at the top of every page.

## Running it

There's nothing to install. Clone the repo and open `index.html` in a browser:

```sh
git clone https://github.com/jot747/CalorEase.git
cd CalorEase
open index.html        # macOS  (Windows: start index.html)
```

You can also serve it locally, for example with `python3 -m http.server`, and visit http://localhost:8000.

## Project structure

```
├── index.html              # Home – calorie budget, restaurants, cuisines
├── pages/
│   ├── restaurant.html     # Menu, nutrition cards, cart and calorie progress
│   └── checkout.html       # Cart summary + delivery address map
├── css/
│   ├── home.css
│   ├── restaurant.css
│   └── checkout.css
├── js/
│   ├── home.js
│   ├── menu-data.js        # Menu items and nutrition data
│   ├── restaurant.js       # Cart, calorie progress bar, category tabs
│   └── checkout.js         # Leaflet map, reverse geocoding, cart summary
├── assets/
│   ├── fonts/              # JUST Sans
│   └── images/
│       ├── restaurants/
│       └── menu/
└── docs/screenshots/
```

## Tech

HTML · CSS · JavaScript · Leaflet + OpenStreetMap · Font Awesome

> This is a front-end prototype. Menu data is hard-coded and there's no real ordering or payment.
