# Geaux337 Client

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
- Map: Leaflet/Geoapify maps with selectable event pins and cards.
- Profile: guest entry, appearance, invite sheet and organizer application form.
- Ticketing: external ticket URLs are the discovery-launch model. A development-only limited-capacity class illustrates native quantity selection and a disabled payment action. The ticket wallet and native-sale action are hidden from production navigation.
- Authentication: Clerk login/registration, verified contact management, server-backed organizer application and activation. Social connections and required SMS verification must be enabled in the Clerk dashboard.
- No Base44 SDK, JSX source, Vite, or TanStack Router in the migrated repository.

## Authentication setup

Copy the example to a private `.env.local` only if one does not exist. Use the same Clerk application and matching keys in all three frontends and the server. Set the API and frontend origins to the real development addresses. Restart after changes; rebuild after changing public environment variables in production.

Registration routes to Profile. Configure required, verified phone sign-up in Clerk. Organizer activation uses a separate text code issued only after admin approval; verify access using the original account. The code never appears in the URL. Unconfigured login is unavailable, rather than simulated.

## Live event discovery — Batch 19

Explore, date/category/location filters, event detail and the map use the server's public event API in development and production. No development event fixtures are loaded or substituted. A missing event returns a not-found response; a service failure displays a retry state. The catalog refreshes on visible event screens, window focus, and explicit refresh. Completed listings show Passed through the next day at 3 AM Central, then disappear. Only the server's public records are displayed.

Events with valid coordinates receive map pins; other listings remain in Explore and support address directions. Address geocoding is available from event creation/editing in the management portals (Batch 23). Payment processing, ticket wallet, and paid placement are not connected to account data yet. Development-only ticket wallet samples remain isolated and outside live navigation.

## Persistent saved events — Batch 20

The heart action and Saved tab use the authenticated Events API with the active Clerk session. Favorites belong to the same consumer account on every device and across admin/organizer/staff access. Guests are directed to the existing login flow. The list and heart states update only after confirmed server responses, refresh on existing catalog revalidation, and reset when the Clerk session changes. Failures show a retry state instead of a false empty list.

Saved events that are archived or otherwise no longer publicly visible disappear automatically. The server retains historical associations unless the user explicitly unsaves; no event records are deleted. The Saved tab uses its own authenticated response, independent of Explore filters. Install the matching server migration and API batch before testing. No new client dependencies or environment values are required.

## Planned repositories

| Repository         | Port | Role                                                                       |
| ------------------ | ---- | -------------------------------------------------------------------------- |
| geaux337-marketing | 3000 | Desktop/public website with the same canonical event information           |
| geaux337-client    | 3001 | Mobile-first consumer application                                          |
| geaux337-organizer | 3002 | Organizer onboarding and event management                                  |
| geaux337-admin     | 3003 | Platform-wide management, event moderation and metrics                     |
| geaux337-server    | 5001 | API, Clerk identity verification, authorization, database and integrations |

Admin, organizer and server event management are implemented in the preceding batches. Marketing still awaits its finalized design. Organizer event submission will support three ticket modes: no ticket required, external URL, and future native ticketing (price, available spots/capacity, per-order limits). Stripe Connect onboarding, verified webhooks, inventory reservations, payment confirmation, ticket issuance, refund handling and QR check-in are deferred.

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

## Event analytics — Batch 21

Visible event detail visits and outbound external ticket link activations submit best-effort, idempotent engagement requests, including guest visits. Link navigation is never blocked by analytics. Signed-in consumer sessions record one active user per Central civil day, deduplicated on the server. Saved-event engagement is recorded atomically by the server when a new favorite is created, not on repeated save requests. No personal visitor data or device tracking identifier is sent for views/clicks. External link clicks do not indicate ticket purchases. Install the matching server analytics migration and API.

## Promotion placement — Batch 22

The public catalog maps only server-authorized active promotion windows; selecting a request in another portal never adds priority. The existing larger promoted card and two-slot rotating section appear before regular listings in the matching category (category plans) or All feed (homepage plan), respecting existing date, city and search filters. Each event appears once per feed. Priority ends at the event/placement cutoff; expired cards return to normal and revoked listings refresh through the existing 30-second catalog refresh and manual Refresh. Install the Batch 22 server migration and API.

## Location services — Batch 23

Set the browser `NEXT_PUBLIC_GEOAPIFY_API_KEY` in .env.local and restart or rebuild.
The existing Leaflet map uses Geoapify light and dark tiles with attribution.
Nearby events uses a 25-mile straight-line filter only after the browser grants
permission. Coordinates stay in component memory; the map tile viewport can reveal
the approximate viewed area to the tile provider. The server receives no visitor
coordinates. Multiple overlapping markers can be opened to choose an event.
Unlocated listings remain visible in Explore; the directions action uses saved
coordinates when available, otherwise the street address. If tile requests fail,
the list remains accessible. No schema changes or new client dependencies.

## Event covers — Batch 23A

The public event API provides optimized image URLs when a managed cover is published. Standard/promoted cards use the medium derivative, map cards the thumbnail, and event details the large derivative. Older external HTTPS covers continue to work as fallbacks. No R2 credentials or private image IDs are needed in this repo.
