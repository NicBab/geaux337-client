# Geaux337 Client — Authentication Batch 02

Mobile-first consumer application migrated from the updated Base44 export. This is a new standalone Next.js repository, not a patch to the Base44 project.

## Start locally

Use Node.js 22 or 24 and npm.

```bash
npm ci
npm run dev
```

Browse http://localhost:3001. Resize your desktop browser to a mobile viewport or open responsive device mode. The app has a centered 520px maximum width, native-style bottom navigation, original purple brand palette, light/dark/system themes, and safe-area spacing.

## Development scope

- Explore: date picker, Today/Tonight/Tomorrow/This Weekend, city, categories, text search, list/map switch, event details and favorites.
- Map: Leaflet/CARTO maps with selectable event pins and cards.
- Profile: guest entry, appearance, invite sheet and organizer application form.
- Ticketing: external ticket URLs are the discovery-launch model. A development-only limited-capacity class illustrates native quantity selection and a disabled payment action. The ticket wallet and native-sale action are hidden from production navigation.
- Authentication: Clerk login/registration, verified contact management, server-backed organizer application and activation. Social connections and required SMS verification must be enabled in the Clerk dashboard.
- No Base44 SDK, JSX source, Vite, or TanStack Router in the migrated repository.

## Authentication setup

Copy the example to a private `.env.local` only if one does not exist. Use the same Clerk application and matching keys in all three frontends and the server. Set the API and frontend origins to the real development addresses. Restart after changes; rebuild after changing public environment variables in production.

Registration routes to Profile. Configure required, verified phone sign-up in Clerk. Organizer activation uses a separate text code issued only after admin approval; verify access using the original account. The code never appears in the URL. Unconfigured login is unavailable, rather than simulated.

## Development-only catalog

The approved sample catalog is in `dev/fixtures/events.json`, with five photographic preview images in `dev/fixtures/images/`. The development catalog generates dates relative to today in America/Chicago. It is not genuine event data. Preview favorites are in-memory only, never an authenticated account. Sample external tickets use example.com.

The server-only catalog boundary reads these files only when NODE_ENV is development. Production builds have no live catalog until the centralized API is connected; no fixture is silently substituted. Preview image sources (Unsplash) are for evaluating the UI and do not establish actual event imagery:

- Acoustic: photo-1516280440614-37939bbacd81
- Market: photo-1488459716781-31db52582fe9
- Art: photo-1513364776144-60967b0f800f
- Family: photo-1519331379826-f10be5486c6f
- Nightlife: photo-1514525253161-7a46d19cd819

## Planned repositories

| Repository         | Port | Role                                                                       |
| ------------------ | ---- | -------------------------------------------------------------------------- |
| geaux337-marketing | 3000 | Desktop/public website with the same canonical event information           |
| geaux337-client    | 3001 | Mobile-first consumer application                                          |
| geaux337-organizer | 3002 | Organizer onboarding and event management                                  |
| geaux337-admin     | 3003 | Platform-wide management, event moderation and metrics                     |
| geaux337-server    | 5001 | API, Clerk identity verification, authorization, database and integrations |

Only the client is delivered in this batch. The other repositories remain unimplemented. Organizer event submission will support three ticket modes: no ticket required, external URL, and future native ticketing (price, available spots/capacity, per-order limits). Stripe Connect onboarding, verified webhooks, inventory reservations, payment confirmation, ticket issuance, refund handling and QR check-in are deferred.

The marketing repository will use the finalized Lovable design and the same server event records rather than a duplicated catalog.

## Quality gates

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run dev:clean` and `npm run build:clean` remove the local Next.js cache first.

See `AGENTS.md` for the unchanged approved Novaris frontend architecture and `UI-BATCH-01.md` for the file manifest.
