# Halloween Candy Hunt — Frontend

A small React + Vite + TypeScript frontend for a 3D Halloween candy hunt game using React Three Fiber. It renders the scene, tracks time and collected candies, and lets players submit scores to a simple leaderboard API.

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the app at the URL printed in the terminal (usually `http://localhost:5173`).

Note: The leaderboard expects a backend running at `http://localhost:3000` with `/leaderboard` and `/scores` endpoints (see API section below).

## Scripts

- `npm run dev`: Start Vite dev server
- `npm run build`: Type-check and build for production into `dist/`
- `npm run preview`: Preview the production build locally
- `npm run lint`: Run ESLint

## Tech stack

- React 19 + TypeScript
- Vite
- React Three Fiber (`@react-three/fiber`) and Drei helpers (`@react-three/drei`)
- State: Zustand
- Data fetching/caching: TanStack Query

## Gameplay (frontend)

- The HUD shows elapsed time and candies collected.
- When you collect all candies, the HUD prompts for a username and can submit your score.
- A leaderboard overlay appears after submission or on game over.

## Leaderboard API (required for score submission)

The frontend uses a fixed API base: `http://localhost:3000` (see `src/components/hud.tsx`). Adjust there for other environments.

- GET `/leaderboard?limit=10`

  - Response:
    ```json
    {
      "total": 42,
      "entries": [{ "rank": 1, "username": "player1", "elapsedMs": 73123 }]
    }
    ```

- POST `/scores`
  - Body:
    ```json
    { "username": "your-name", "elapsedMs": 73123 }
    ```

### Quick test with curl

```bash
curl "http://localhost:3000/leaderboard?limit=10"

curl -X POST "http://localhost:3000/scores" \
  -H "Content-Type: application/json" \
  -d '{"username":"test","elapsedMs":12345}'
```

## Project structure

```
src/
  components/
    hud.tsx            # HUD overlay, leaderboard + score submit
  pages/
    app.tsx            # Main scene (rendered inside <Canvas />)
  stores/
    useGameStore.ts    # Game state (candies, timer, game over)
  styles/
    index.css
```

## Build & deploy

```bash
npm run build
```

This outputs static assets to `dist/`, which you can host on any static server or CDN. To verify locally:

```bash
npm run preview
```

## Troubleshooting

- Blank screen or WebGL errors: ensure your browser supports WebGL/WebGPU and hardware acceleration.
- Leaderboard not loading or score submit failing: make sure the backend is running at `http://localhost:3000` and implements the endpoints above.
- Port conflicts: stop other dev servers, or configure Vite server port in `vite.config.ts`.
