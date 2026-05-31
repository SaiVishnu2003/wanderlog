# WanderLog 🌍

**Your Travel Bucket List, Powered by Real-World Data**

A single-page React app where authenticated users explore countries, search and filter them, and build a personal travel bucket list.

---

## Tech Stack

- React 18 + Vite
- React Router v6
- Plain CSS (custom properties)
- REST Countries API (no key)
- Reqres.in (mock auth)

---

## How to Run Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173)

---

## Test Credentials

- **Email:** `eve.holt@reqres.in`
- **Password:** any string (e.g. `password`)

Other working emails: `george.bluth@reqres.in`, `janet.weaver@reqres.in`

> Note: Reqres only accepts a fixed set of emails. Invalid emails show a graceful error message.

---

## Features

1. **Authentication** — Login + Sign Up via Reqres.in mock API
2. **Protected Routes** — Unauthenticated users redirected to login
3. **Session Persistence** — Auth token + user stored in localStorage
4. **API Fetching** — 250+ countries from REST Countries API with loading/error states; results cached in sessionStorage
5. **Country Detail** — Flag, capital, population, area, currencies, languages, bordering countries
6. **Bucket List & Visited** — Per-user lists persisted in localStorage; stats banner shows world coverage %
7. **Responsive Layout** — Desktop-first, collapses cleanly on mobile

---

## What I'd Improve with More Time

- Add country search with autocomplete / typeahead debounce
- Implement the stretch goal: drag-to-reorder bucket list with HTML5 drag events
- Add a world map visualization highlighting visited countries
- Add dark mode toggle persisted in localStorage
- Add pagination or virtual scrolling for the 250-country grid (performance)
