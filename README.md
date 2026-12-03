# SitNTalk — Cafe Website & Reservation System

A full-stack MERN web application for a premium café: a cinematic scroll-driven landing page, a browsable menu, a gallery, a contact form, and an online table-reservation flow with a (simulated) deposit payment. A protected admin panel lets staff manage the menu, reservations and customer messages.

> *"Designed for conversations that matter."*

![Stack](https://img.shields.io/badge/stack-MERN-3E2723)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Express](https://img.shields.io/badge/Express-5-000000)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248)
![License](https://img.shields.io/badge/license-ISC-D17A22)

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Environment Variables](#environment-variables)
6. [Available Scripts](#available-scripts)
7. [API Reference](#api-reference)
8. [Data Models](#data-models)
9. [Authentication & Authorization](#authentication--authorization)
10. [Frontend Architecture](#frontend-architecture)
11. [The Scroll Animation](#the-scroll-animation)
12. [Reservation & Payment Flow](#reservation--payment-flow)
13. [Admin Panel](#admin-panel)
14. [Design System](#design-system)
15. [Known Limitations](#known-limitations)
16. [Roadmap](#roadmap)
17. [License](#license)

---

## Features

### Customer-facing
- **Cinematic landing page** — a single-page experience (Hero → Menu → About → Gallery → Contact) over a full-screen background that plays as you scroll.
- **Scroll-scrubbed canvas animation** — 240 pre-rendered frames drawn to an HTML canvas, driven by scroll position with spring smoothing.
- **Smooth scrolling** via Lenis, animated page reveals via Framer Motion, a custom cursor, and an animated preloader.
- **Menu** with category filters (Coffee, Coolers, Food, Desserts). Items load from the API and fall back to a built-in menu if the backend is unreachable.
- **Gallery** with category filters (Interior, Coffee, Food, People, Ambience) and a keyboard-friendly lightbox with next/previous navigation.
- **Table reservations** — a three-stage flow (details → demo payment → confirmation) that issues a booking ID and reference number.
- **Contact form** that stores messages in MongoDB.
- **Account pages** — register, login, forgot-password and reset-password (token-based).
- **Toast notifications**, loading states and a 404 page.
- **Responsive layout** with a mobile navigation drawer.

### Admin
- **Dashboard** with live counts: menu items, reservations, pending reservations and messages.
- **Menu management** — create, edit and delete items, including `available` and `featured` flags.
- **Reservation management** — review bookings, change status (pending / confirmed / cancelled / completed) and delete.
- **Message inbox** — read and delete contact-form submissions.
- **Role-guarded routes** on the client and JWT-protected endpoints on the server.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, React Router 7, Vite 8, Tailwind CSS 3, Framer Motion 13, Lenis (smooth scroll), Lucide React (icons), Axios |
| **Backend** | Node.js, Express 5, Mongoose 9 |
| **Database** | MongoDB |
| **Auth & Security** | JSON Web Tokens, bcrypt, Helmet, CORS |
| **Tooling** | Oxlint, PostCSS + Autoprefixer, `concurrently` (run client + server together) |

---

## Project Structure

```
SitnTalk/
├── package.json                 # Root scripts: run client + server together
├── .env.example                 # Server environment template
│
├── client/                      # React + Vite frontend
│   ├── index.html
│   ├── tailwind.config.js       # Café colour palette + fonts
│   ├── vite.config.js
│   ├── public/
│   │   └── images/
│   │       ├── Final/           # 240 scroll-animation frames (.jpg)
│   │       ├── menu/            # Menu item photos
│   │       └── *.jpg / *.png    # Gallery and section imagery
│   └── src/
│       ├── App.jsx              # Providers, layout and route table
│       ├── main.jsx
│       ├── components/          # Navbar, Footer, Preloader, CustomCursor,
│       │                        # CanvasScrollBackground, CinematicScrollBackground,
│       │                        # Lightbox, SmoothScroll, RevealText, Button,
│       │                        # SectionHeading, Loading, ProtectedRoute
│       ├── context/
│       │   ├── AuthContext.jsx  # Login state + localStorage persistence
│       │   └── ToastContext.jsx # Global toast notifications
│       ├── pages/
│       │   ├── Home.jsx         # Composes Hero, Menu, About, Gallery, Contact
│       │   ├── Menu.jsx, About.jsx, Gallery.jsx, Contact.jsx
│       │   ├── Reservation.jsx  # 3-stage booking + demo payment
│       │   ├── Login.jsx, Register.jsx, ForgotPassword.jsx, ResetPassword.jsx
│       │   ├── NotFound.jsx
│       │   └── admin/           # AdminLogin, Dashboard, MenuManagement,
│       │                        # ReservationManagement, MessageManagement
│       └── services/
│           └── api.js           # Axios instance with auth interceptor
│
└── server/                      # Express + Mongoose backend
    ├── server.js                # App entry: middleware, routes, error handlers
    ├── config/db.js             # MongoDB connection
    ├── controllers/             # auth, menu, reservation, contact
    ├── middleware/              # authMiddleware (protect), errorMiddleware
    ├── models/                  # User, MenuItem, Reservation, ContactMessage
    └── routes/                  # authRoutes, menuRoutes, reservationRoutes, contactRoutes
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm**
- **MongoDB** — a local instance (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas cluster

### 1. Clone and install

```bash
git clone <your-repo-url> SitnTalk
cd SitnTalk

# Root (provides the combined dev script)
npm install

# Server dependencies
cd server && npm install && cd ..

# Client dependencies
cd client && npm install && cd ..
```

### 2. Configure environment

The server reads its configuration from a `.env` file. Copy the template and edit it:

```bash
cp .env.example server/.env
```

Then set a strong `JWT_SECRET` (see [Environment Variables](#environment-variables)).

> The server calls `dotenv.config()` with no path, so the `.env` file must be in the directory you launch the server from — `server/` when using the scripts below.

### 3. Run in development

From the repository root, start both apps together:

```bash
npm run dev
```

| Service | URL |
|---|---|
| Client (Vite) | http://localhost:5173 |
| API (Express) | http://localhost:5000/api |

Or run them separately:

```bash
npm run server   # Express with node --watch
npm run client   # Vite dev server
```

### 4. Create your first admin account

There is no seed script. Register an account through the UI at `/register` (or `POST /api/auth/register`), then sign in at `/admin/login`. See [Known Limitations](#known-limitations) — registration currently grants the `admin` role to every new user, so lock this down before deploying.

### 5. Add menu items (optional)

The menu page shows a built-in fallback menu if the database has no items or the API is down. To manage real items, sign in as admin and use **Admin → Menu Management**.

### Production build

```bash
cd client
npm run build      # outputs to client/dist
npm run preview    # preview the production build locally

cd ../server
npm start          # node server.js
```

Set `VITE_API_URL` at build time so the client points at your deployed API.

---

## Environment Variables

### Server (`server/.env`)

| Variable | Example | Description |
|---|---|---|
| `PORT` | `5000` | Port the Express server listens on (defaults to 5000). |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/sitntalk` | MongoDB connection string. The server exits if it cannot connect. |
| `JWT_SECRET` | *(long random string)* | Secret used to sign and verify JWTs. **Required**; never commit a real value. |
| `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin (falls back to `*` if unset). |
| `WHATSAPP_NUMBER` | `1234567890` | Present in `.env.example` but not yet used by the code. |
| `NODE_ENV` | `production` | When `production`, error responses omit stack traces. |

### Client (`client/.env`, optional)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000/api` | Base URL for all API requests. |

---

## Available Scripts

### Root

| Command | Description |
|---|---|
| `npm run dev` | Run server and client concurrently |
| `npm run server` | Run the API in watch mode |
| `npm run client` | Run the Vite dev server |

### `client/`

| Command | Description |
|---|---|
| `npm run dev` | Start Vite with HMR |
| `npm run build` | Create a production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint |

### `server/`

| Command | Description |
|---|---|
| `npm run dev` | `node --watch server.js` |
| `npm start` | `node server.js` |

---

## API Reference

Base URL: `http://localhost:5000/api`

All responses use the shape `{ "success": true, "data": ... }`. Errors return `{ "success": false, "message": "...", "stack": ... }` (the stack is omitted in production).

🔒 = requires `Authorization: Bearer <token>`.

### Auth — `/api/auth`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/login` | — | Log in with `{ email, password }`; returns user info and a JWT |
| `POST` | `/register` | — | Create an account with `{ name, email, password }`; returns user info and a JWT |
| `POST` | `/forgot-password` | — | Generate a reset token for `{ email }` (10-minute expiry) |
| `PUT` | `/reset-password/:token` | — | Set a new password with `{ password }` |

### Menu — `/api/menu`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/` | — | List all menu items |
| `GET` | `/featured` | — | List items where `featured: true` |
| `GET` | `/category/:category` | — | List items in a category |
| `GET` | `/:id` | — | Get one item |
| `POST` | `/` | 🔒 | Create an item |
| `PUT` | `/:id` | 🔒 | Update an item (validators run) |
| `DELETE` | `/:id` | 🔒 | Delete an item |

### Reservations — `/api/reservations`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/` | — | Create a reservation; the server generates `bookingId` and `referenceNumber` |
| `POST` | `/:id/payment` | — | Simulate a deposit payment; marks `paymentStatus: "paid"` after a 1.5 s delay |
| `GET` | `/` | 🔒 | List all reservations, newest first |
| `GET` | `/:id` | 🔒 | Get one reservation |
| `PUT` | `/:id` | 🔒 | Update `status` |
| `DELETE` | `/:id` | 🔒 | Delete a reservation |

### Contact — `/api/contact`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/` | — | Submit `{ name, email, phone, message }` |
| `GET` | `/` | 🔒 | List all messages, newest first |
| `DELETE` | `/:id` | 🔒 | Delete a message |

### Example requests

```bash
# Log in
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"your-password"}'

# Create a reservation
curl -X POST http://localhost:5000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha","phone":"9876543210","email":"asha@example.com",
       "date":"2026-12-20","time":"19:30","guests":4,
       "specialRequest":"Window table"}'

# Create a menu item (admin)
curl -X POST http://localhost:5000/api/menu \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Flat White","description":"Double ristretto, velvety milk",
       "category":"Coffee","price":190,"featured":true}'
```

---

## Data Models

### `User`
| Field | Type | Notes |
|---|---|---|
| `name` | String | required |
| `email` | String | required, unique |
| `password` | String | required, bcrypt hash |
| `role` | String | default `"admin"` |
| `resetPasswordToken` | String | SHA-256 hash of the emailed token |
| `resetPasswordExpire` | Date | 10 minutes after request |
| `createdAt` / `updatedAt` | Date | automatic timestamps |

### `MenuItem`
| Field | Type | Notes |
|---|---|---|
| `name`, `description`, `category` | String | required |
| `price` | Number | required |
| `image` | String | image path or URL |
| `available` | Boolean | default `true` |
| `featured` | Boolean | default `false` |

### `Reservation`
| Field | Type | Notes |
|---|---|---|
| `name`, `phone`, `email` | String | required |
| `date`, `time` | String | required |
| `guests` | Number | required, min 1 |
| `specialRequest` | String | optional |
| `status` | Enum | `pending` (default), `confirmed`, `cancelled`, `completed` |
| `paymentStatus` | Enum | `pending` (default), `paid`, `failed` |
| `bookingId` | String | generated, e.g. `ST-2026-48213` |
| `referenceNumber` | String | generated, e.g. `SIT-48213` |

### `ContactMessage`
| Field | Type | Notes |
|---|---|---|
| `name`, `email`, `phone`, `message` | String | all required |

---

## Authentication & Authorization

1. **Login / register** returns a JWT signed with `JWT_SECRET`, valid for **30 days**.
2. **Passwords** are hashed with bcrypt (10 salt rounds) and never returned by the API.
3. **Client persistence** — `AuthContext` stores the user object (including the token) in `localStorage` under `userInfo`; an Axios request interceptor attaches `Authorization: Bearer <token>` automatically.
4. **Server protection** — the `protect` middleware verifies the token, loads the user (without the password hash) onto `req.user`, and rejects the request with `401` otherwise.
5. **Client protection** — `ProtectedRoute` wraps all `/admin/*` pages and redirects to `/admin/login` unless `user.role === 'admin'`.
6. **Password reset** — a random 20-byte token is generated; only its SHA-256 hash is stored, with a 10-minute expiry. Resetting clears the token. In the current demo build the raw token is returned in the response instead of being emailed.
7. **HTTP hardening** — `helmet()` for security headers and CORS restricted to `CLIENT_URL`.

---

## Frontend Architecture

- **Routing** — React Router 7. The home page is a single-page experience; navbar links like `/#menu` scroll to sections. Independent flows (`/reservation`, auth pages, admin pages) are separate routes.
- **State** — React Context for auth and toasts; local component state for forms and data fetching. No global store.
- **Data access** — a single Axios instance (`services/api.js`) with a request interceptor for the bearer token.
- **Resilience** — the menu page falls back to bundled menu data when the API fails, so the site still renders without a backend.
- **Styling** — Tailwind with a custom café palette and Inter / Playfair Display fonts.
- **Animation** — Framer Motion for reveals, the preloader and the scroll-spring; Lenis for inertial scrolling.

---

## The Scroll Animation

`CanvasScrollBackground` renders the hero "video" by scrubbing through image frames instead of playing a video file:

- **240 frames** (`/images/Final/sitntalk-bg_gwr_video_mvp_000001.jpg` … `000240.jpg`) are drawn onto a full-viewport `<canvas>`.
- **Scroll → frame mapping** — page scroll progress (0–1) is passed through a Framer Motion `useSpring` (stiffness 100, damping 30) and converted to a frame index, which gives smooth, inertial scrubbing.
- **Staged loading** — the first **10 frames load immediately** so the first scroll is instant; the remaining frames load in background batches of 10 to avoid saturating the network or CPU.
- **Cover-fit drawing** — each frame is scaled and centred to cover the viewport, preserving aspect ratio.
- **HiDPI aware** — the canvas is sized using `devicePixelRatio` and redrawn on resize.
- **Mobile tuning** — scrubbing speed is adjusted on small screens because the page is much longer there.
- **Preloader** — a 2.5 s animated preloader masks the initial frame loading.

`CinematicScrollBackground` is an alternative four-image "fly-through" effect that uses scale and opacity transforms tied to scroll progress.

---

## Reservation & Payment Flow

```
┌────────────┐   POST /reservations   ┌──────────────┐   POST /reservations/:id/payment   ┌───────────────┐
│ 1. Details │ ─────────────────────▶ │ 2. Demo pay  │ ─────────────────────────────────▶ │ 3. Confirmed  │
│   (form)   │   bookingId + ref no.  │ ₹500 deposit │        paymentStatus = "paid"      │  booking card │
└────────────┘                        └──────────────┘                                    └───────────────┘
```

1. The guest fills in name, phone, email, date, time, party size and an optional special request. Party size is validated client-side (minimum 1) and server-side.
2. The API creates the reservation with `status: "pending"`, plus a generated `bookingId` (`ST-<year>-<5 digits>`) and `referenceNumber` (`SIT-<5 digits>`).
3. The **demo payment gateway** shows a ₹500 deposit. It is **simulated** — no real transaction occurs. The server waits 1.5 s and flips `paymentStatus` to `paid`.
4. A confirmation card shows the booking ID, reference number, date/time, party size and payment status. Staff then confirm the booking from the admin panel.

---

## Admin Panel

| Route | Purpose |
|---|---|
| `/admin/login` | Admin sign-in (redirects to the dashboard if already signed in) |
| `/admin/dashboard` | Stat cards: menu items, reservations, pending reservations, messages |
| `/admin/menu` | Add / edit / delete menu items; toggle availability and featured |
| `/admin/reservations` | View bookings, update status, delete |
| `/admin/messages` | Read and delete contact messages |

Every admin page shares a sidebar and uses confirmation prompts before destructive actions.

---

## Design System

Defined in `client/tailwind.config.js`:

| Token | Hex | Use |
|---|---|---|
| `cafe-charcoal` | `#1A1A1A` | Primary dark / text |
| `cafe-cream` | `#FDFBF7` | Page background |
| `cafe-offwhite` | `#FAFAFA` | Surfaces |
| `cafe-brown` | `#3E2723` | Warm accent |
| `cafe-beige` | `#EFEBE4` | Soft backgrounds |
| `cafe-taupe` | `#8D8177` | Muted text |
| `cafe-caramel` | `#D17A22` | Highlights / CTAs |

**Typography:** *Playfair Display* (serif headings) and *Inter* (body).

---

## Known Limitations

This project is a demo/portfolio build. Before any real deployment, address the following:

**Security**
- `POST /api/auth/register` is public and new users default to `role: "admin"`, so anyone who registers gains admin access. Restrict registration, seed a single admin, and default new users to a non-admin role.
- `forgot-password` returns the reset token in the response (demo mode) and reveals whether an email exists. Send the token by email and return a generic message.
- The `protect` middleware can call `next()` twice on an invalid token; it should return after the first call.
- There is no rate limiting or request-body validation on public endpoints (login, reservations, contact). Consider `express-rate-limit` and a schema validator such as Zod or Joi.
- `createMessage` and `createReservation` spread `req.body` straight into the model, which allows clients to set fields such as `status` or `paymentStatus`. Whitelist accepted fields.
- `POST /api/reservations/:id/payment` is unauthenticated and not tied to a real payment provider.
- The JWT is stored in `localStorage`, which is exposed to XSS; consider httpOnly cookies.

**Functionality**
- Payment is simulated; there is no real gateway integration.
- No email or WhatsApp notifications are sent (`WHATSAPP_NUMBER` is currently unused).
- No double-booking or table-capacity checks; `date` and `time` are stored as plain strings.
- No pagination on list endpoints.
- No image upload — menu images are paths or URLs.
- Some footer quick links (`/menu`, `/about`) point to routes that don't exist, because those sections live on the home page as hash anchors (`/#menu`, `/#about`).
- No automated tests.

**Performance**
- The 240-frame animation is image-heavy (~15 MB of frames). Consider WebP/AVIF, fewer frames for mobile, or a video-based approach for slow connections.

---

## Roadmap

- [ ] Role-based access (`admin` / `staff` / `customer`) and a one-time admin seed script
- [ ] Real payment gateway (e.g. Razorpay) with webhook verification
- [ ] Email / WhatsApp confirmations and reminders
- [ ] Table inventory, time-slot availability and double-booking prevention
- [ ] Image uploads for menu items (Cloudinary or S3)
- [ ] Input validation, rate limiting and audit logging
- [ ] Unit, integration and E2E tests (Vitest, Supertest, Playwright)
- [ ] Docker Compose setup (client, server, MongoDB) and CI/CD
- [ ] Accessibility audit and reduced-motion support for the scroll animation
- [ ] SEO: per-section metadata, sitemap, Open Graph tags

---

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a pull request

---

## License

Released under the [ISC License](https://opensource.org/license/isc-license-txt).

---

<p align="center">Built with ☕ and React by <b>Misky</b></p>
