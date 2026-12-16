# NoteHub

NoteHub is a full-stack-style notes application built with **Next.js (App Router)** and **TypeScript**. Users can sign up, log in, and manage their personal notes: create, search, filter by tag, preview and delete them. The project combines server-side rendering with client-side data management and cookie-based authentication.

**Live demo:** https://09-auth-zafer0512.vercel.app

## Features

- **Authentication:** sign up, log in and log out; session stored in cookies and refreshed automatically.
- **Route protection:** a Next.js proxy redirects guests away from private pages and signed-in users away from the auth pages.
- **Notes management:** create, view and delete notes with a title, content and tag.
- **Search and filters:** debounced keyword search and filtering by tag through parallel routes (`/notes/filter/[...slug]`).
- **Pagination:** server-driven pagination with `react-paginate`.
- **Note preview modal:** intercepting routes open a note in a modal on top of the list, while a direct link opens a full page.
- **Draft autosave:** the "Create note" form keeps its draft in a Zustand store persisted to `localStorage`.
- **User profile:** view and edit the profile (username) with the data kept in a global auth store.
- **SSR + CSR:** data is prefetched on the server and hydrated on the client with TanStack Query.
- **SEO:** page metadata and Open Graph tags, including dynamic metadata for filters and individual notes.

## Tech stack

Next.js (App Router), React, TypeScript, TanStack Query, Zustand, Axios, CSS Modules, react-paginate, use-debounce, Vercel.

## Getting started

```bash
git clone https://github.com/YOUR_USERNAME/09-auth.git
cd 09-auth
npm install
```

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For production, set `NEXT_PUBLIC_API_URL` to the URL of the deployed app (for example on Vercel).

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm start`     | Run the production build     |

## Project structure

```
app/
├── (auth routes)/      sign-in, sign-up
├── (private routes)/   notes (list, filters, details, create), profile, modal slot
├── api/                route handlers that call the backend API
components/             reusable UI components
lib/                    API clients (client/server), Zustand stores, utils
types/                  shared TypeScript types
proxy.ts                route protection
```

## Notes

The backend REST API is provided by GoIT (`notehub-api.goit.study`); the app talks to it through its own `/api` route handlers.
