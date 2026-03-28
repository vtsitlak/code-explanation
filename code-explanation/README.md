# Code Explanation — Frontend

Vite + React client for the [Code Explanation](../README.md) app.

## Stack

- React 19, Vite 5, Tailwind CSS v4  
- `react-markdown` + `remark-gfm` for rendering model output  
- ESLint (`eslint-plugin-react`, `react/prop-types` disabled project-wide in `.eslintrc.cjs`)

## Environment

Create `.env` in this folder:

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

Match the host and port to your [Express server](../server/README.md) `PORT`.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173 (default)
npm run build
npm run preview
npm run lint
```

## UI overview

- **`CodeExplainForm`**: language `select` (`name="language"`), code `textarea` (`name="code"`), submit → `explainCode` in `src/actions/index.js`.
- **`CodeExplanation`**: markdown body for successful responses.
- **`ErroeMessage`**: styled error text when the API returns an error.

See the [root README](../README.md) for a screenshot and end-to-end flow.
