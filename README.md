# Clink

**Find the best version of the drink you're craving.** Clink is a mobile-first web app for discovering and reviewing cocktails at Chicago bars and restaurants. Instead of reviewing a whole restaurant, you search for a specific drink, such as an old fashioned, a mezcal cocktail or a non-alcoholic spritz, and see which places serve it, where they are and what other people thought of that exact drink.

<p align="center">
  <img src="docs/screenshots/search-results.jpg" width="260" alt="Searching for an old fashioned shows matching drinks and pins on a map" />
  <img src="docs/screenshots/restaurant-modal.jpg" width="260" alt="Tapping a map pin shows the matching drinks at that restaurant" />
  <img src="docs/screenshots/restaurant.jpg" width="260" alt="A restaurant page with its full drink menu" />
</p>

## Features

- **Drink-first search.** One search box handles cocktail names ("old fashioned"), spirits ("mezcal") and restaurant names. A lightweight decision engine uses Levenshtein similarity against cocktail and liquor keyword lists to classify each query and route it to the right search strategy.
- **Map view.** Results are pinned on a map. Tapping a pin shows the matching drinks at that restaurant.
- **Real menus, structured by LLMs.** About 1,700 drinks from 50 Chicago restaurants, extracted from their published menus (PDFs, images and web pages) into structured data (name, ingredients, price, spirit, beverage type and cocktail category) using GPT-3.5 and GPT-4.
- **Per-drink reviews.** Every menu item has its own star rating and reviews. Results are ranked by a weighted score of average rating and review count.
- **Profiles.** Signed-in users get a profile with their reviews, follower and following counts, and a flow for posting new reviews.

<p align="center">
  <img src="docs/screenshots/profile.jpg" width="260" alt="A user profile with their drink reviews" />
  <img src="docs/screenshots/post-review.jpg" width="260" alt="Picking a drink to review from a restaurant's menu" />
  <img src="docs/screenshots/write-review.jpg" width="260" alt="Writing a review with a star rating" />
</p>

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | Vue 3, TypeScript, Vite, Tailwind CSS, shadcn-vue / Radix Vue, Google Maps JavaScript API |
| Backend | NestJS, TypeScript, Mongoose, Swagger, Google Places API |
| Data | MongoDB Atlas, with Atlas Search for fuzzy cocktail matching |
| Auth | Auth0 (email and Google sign-in), JWT-protected API routes |
| Data pipeline | OpenAI GPT-3.5 / GPT-4 for menu extraction |
| Infrastructure | Docker, Google Kubernetes Engine, nginx, cert-manager with Let's Encrypt |

## Project layout

```
app/       Vue 3 frontend (served by nginx in production)
server/    NestJS API
shared/    TypeScript types and utilities shared by the frontend and backend
*.yaml     Kubernetes ingress and cert-manager configuration
```

### Styling

The frontend is designed mobile-first at 393px wide. Colors, spacing, radii, borders and the type scale (page title, card title, body, caption) are defined once as CSS variables in `app/src/tailwind.css`, and the shadcn-vue theme variables point at the same palette. Components use those tokens and a few shared classes (`.btn`, `.surface-card`, `.chip`, `.form-control`) instead of hardcoded values, so a palette or spacing change happens in one place.

## Running locally

### Prerequisites

- Node.js 20
- A MongoDB Atlas cluster with a `clink` database, and an Atlas Search index named `cocktail_category` on the `menus` collection (dynamic mappings)
- An Auth0 application, with `http://localhost:5173` allowed as a callback URL and web origin
- A Google Maps Platform API key with the Maps JavaScript and Places APIs enabled

### Environment

Create `server/.env`:

```
MONGODB_USER=
MONGODB_PASSWORD=
MONGODB_APP_NAME=
GOOGLE_MAPS_API_KEY=
AUTH0_DOMAIN=
BASE_SERVICE_URL=http://localhost:3000
```

The MongoDB connection string is built in `server/src/app.module.ts`, and its Atlas host suffix is specific to the original cluster. If you use your own cluster, update the host there.

Create `app/.env`:

```
VITE_GOOGLE_API_KEY=
VITE_SERVICE_URL=http://localhost:3000
VITE_AUTH0_DOMAIN=
VITE_AUTH0_CLIENT_ID=
VITE_AUTH0_CALLBACK_URL=http://localhost:5173/callback
```

### Start the servers

The server's `tsconfig.json` resolves `clink/shared/*` to `./shared`, which matches the Docker build layout. When running outside Docker, link the shared folder into the server first:

```bash
ln -s ../shared server/shared
```

```bash
cd server && npm install && npm run start:dev
```

```bash
cd app && npm install && npm run dev
```

The API runs on `http://localhost:3000`, and the app on `http://localhost:5173`. Clink is designed for phone-sized screens, so it looks best with your browser's device toolbar open.

You can also run both services with Docker:

```bash
docker compose up --build
```

## Deployment

Clink was deployed to Google Kubernetes Engine. Both services are built as Docker images and pushed to Google Container Registry. Secrets are loaded from the `.env` files into Kubernetes secrets, and a GCE ingress with a cert-manager Let's Encrypt certificate serves the frontend over HTTPS.

```bash
gcloud auth login
```

Build and push the images, from the repository root:

```bash
docker build -t gcr.io/<PROJECT_ID>/vue_frontend -f app/Dockerfile .
```

```bash
docker push gcr.io/<PROJECT_ID>/vue_frontend
```

```bash
docker build -t gcr.io/<PROJECT_ID>/node_backend -f server/Dockerfile .
```

```bash
docker push gcr.io/<PROJECT_ID>/node_backend
```

Create or update the secrets:

```bash
kubectl create secret generic vue-frontend-secret --from-env-file=./app/.env --dry-run=client -o yaml | kubectl apply -f -
```

```bash
kubectl create secret generic node-backend-secret --from-env-file=./server/.env --dry-run=client -o yaml | kubectl apply -f -
```

Deploy:

```bash
kubectl apply -f app/deployment.yaml
```

```bash
kubectl apply -f server/deployment.yaml
```

Run `kubectl get services` to find the external IP.

---

<sub>Screenshots were taken from a local build against the real menu data at a 393px-wide phone viewport. The Google Maps project is no longer active, so the two map screenshots (search results and the map-pin popup) draw the map with OpenStreetMap instead of Google Maps. Those two predate the latest UI polish pass; the others show the current styling.</sub>
