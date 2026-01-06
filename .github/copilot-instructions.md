# Copilot instructions — netlifyApp

Purpose: give AI coding agents the minimal, codebase-specific knowledge to be productive.

Big picture
- This is a small Angular 20 application using standalone components (no NgModule). Entry point: `src/main.ts` which bootstraps `src/app/app.ts` (the root standalone component).
- Routing is centralized in `src/app/app.routes.ts` (currently an empty `Routes` array) and wired via `src/app/app.config.ts` using `provideRouter(routes)`.
- Static assets are served from the `public/` folder (configured in `angular.json`). Styles live in `src/styles.css` and component-local styles alongside component templates in `src/app/`.

Key files to inspect
- `package.json` — run scripts: `npm start` (`ng serve`), `npm run build`, `npm test`.
- `angular.json` — build/serve configurations, assets (`public`), and the `browser` entry (`src/main.ts`).
- `src/main.ts` — app bootstrap.  
- `src/app/app.ts` — root component; note `imports: [RouterOutlet]` (standalone pattern) and `templateUrl: './app.html'` / `styleUrl: './app.css'`.
- `src/app/app.routes.ts` — add routes here; `app.config.ts` wire them into `provideRouter`.
- `public/` — static files included in builds (images, redirects, Netlify files).

Project-specific conventions & patterns
- Standalone components: components import dependencies via the `imports` property rather than using NgModules. When adding components, follow the same pattern.
- Router wiring: define routes in `src/app/app.routes.ts` and keep `appConfig` provider-based in `src/app/app.config.ts`.
- Asset inclusion: add static assets to `public/` (not `src/assets`) because `angular.json` includes `public` by glob.
- Build uses `@angular/build:application` and `@angular/build:dev-server` (see `angular.json`). Use the `development`/`production` configurations as named there.

Developer workflows
- Start dev server: `npm start` (runs `ng serve`) — serves at `http://localhost:4200` by default.
- Build for production: `npm run build` (uses `ng build` default configuration `production`).
- Run unit tests: `npm test` (Karma runner configured in `angular.json`).
- Adding a route example (edit these two files):

```ts
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { MyPage } from './mypage.component';

export const routes: Routes = [
  { path: '', component: MyPage },
];
```

```ts
// src/app/app.config.ts (no change required — ensure provideRouter(routes) is present)
```

Tips for making edits
- Keep standalone component style: export a class with `@Component({...})` and use `imports` for Angular features.
- Templates and styles for the root component are plain HTML/CSS files in `src/app/` (e.g., `app.html`, `app.css`). Follow the same pattern for small components if using external template/style files.
- When adding assets referenced by HTML, place them in `public/` and reference by relative path from compiled output (or `/`-rooted paths in templates).

Testing & debugging notes
- Tests run with Karma (`npm test`). Look at `tsconfig.spec.json` and `angular.json` test options if tests fail.
- For runtime debugging, `ng serve` + Chrome DevTools is the common path. Source maps are enabled in development configuration.

Integration points
- Netlify: repository name suggests Netlify deployment; static files placed in `public/` will be included in builds. There is no explicit Netlify config present in repo — check project settings or add `public/_redirects` if needed.

When to open a PR vs quick patch
- Small tweaks (README, simple route additions, small components) can be a quick branch and squash PR. Structural changes (switching to NgModules, changing build configuration) should include a design note in the PR description.

If you can't find something
- Start at `src/main.ts` → `src/app/app.ts` → `src/app/app.config.ts` → `src/app/app.routes.ts` to follow the bootstrap and routing flow.

Files referenced: package.json, angular.json, src/main.ts, src/app/app.ts, src/app/app.config.ts, src/app/app.routes.ts, public/

If any section is unclear or you want examples for component generation, tell me which area to expand. 
