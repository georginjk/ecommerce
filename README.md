# Ecommerce

An e-commerce web application built with **Angular 22**, **TypeScript**, and **Bootstrap 5.3.9**, featuring Home, About, Contact, Product catalog, and Single Product detail pages powered by the [Fake Store API](https://fakestoreapi.com/products).

## Pages & Routes

Configured in `src/app/app.routes.ts`:

- **Home (`/`)** — Displays the hero image carousel (`Carousel`), store introduction, and FAQ accordion (`Accordian`).
- **About (`/about`)** — Store overview and mission alongside a featured image.
- **Contact (`/contact`)** — Customer inquiry form (name, email, inquiry type, message) and an embedded Google Map.
- **Product (`/product`)** — Fetches and lists products from the Fake Store API via `Api.getproducts()` with links to each product's detail page.
- **Product Detail (`/product/:id`)** — `Singlepage` reads the route `id` using `ActivatedRoute` and fetches product details via `Api.getproductId(id)`.

## Project Structure

- `src/app/api.ts` — `Api` injectable service (`getproducts()`, `getproductId(id)`)
- `src/app/navbar/` — `Navbar` navigation bar with `RouterLink` and `RouterLinkActive`
- `src/app/home/` — `Home` page component
- `src/app/carousel/` — `Carousel` Bootstrap slide component
- `src/app/accordian/` — `Accordian` Bootstrap FAQ component
- `src/app/about/` — `About` page component
- `src/app/contact/` — `Contact` page component
- `src/app/product/` — `Product` catalog page component
- `src/app/singlepage/` — `Singlepage` product detail component

## Getting Started

Install dependencies (if not already installed):

```bash
npm install
```

Start the development server:

```bash
npm start
```

Then open `http://localhost:4200/` in your browser.

## Build & Test

Run a production build:

```bash
npm run build
```

Run unit tests:

```bash
npm test
```
