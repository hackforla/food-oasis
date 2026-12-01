This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.<br>
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br>
You will also see any lint errors in the console.

### `npm test`

Opens the Playwright end-to-end tests in Playwright's interactive UI mode
(`playwright test --ui --headed`). The dev server must already be running —
see [Running the Playwright tests locally](#running-the-playwright-tests-locally).

### `npm run test:unit`

Runs the small Jest unit test suite in `src/__test__/` once and exits.

## Running the Playwright tests locally

The end-to-end tests in `tests/` are this client's main test suite, and they
are what CI runs on every pull request to `develop`, `main` and `master`.

**You don't need the API server or a database.** Each test mocks the API calls
it needs (`tests/helpers/mocks.ts`), and the shared fixture in
`tests/helpers/test.ts` answers every other `/api/**` call with a 502. That
fixture also blocks Mapbox map tiles and analytics, and returns a fixed Mapbox
geocoding result, so the tests don't depend on the network.

### One-time setup

From the `client/` folder:

```bash
npm ci
npx playwright install
```

`npx playwright install` downloads the Chromium, Firefox and WebKit browsers
Playwright uses. Run it again after a Playwright version bump if the tests
complain that a browser executable is missing. (On Linux, use
`npx playwright install --with-deps` to also install the system libraries.)

### Run the tests

Playwright does **not** start the app for you (the `webServer` block in
`playwright.config.ts` is commented out). The tests expect the app at
`http://localhost:3000`.

1. In one terminal, start the dev server and leave it running:

   ```bash
   npm start
   ```

2. In a second terminal, run the tests:

   ```bash
   npx playwright test
   ```

When the run finishes, open the HTML report (it opens automatically if a test
failed):

```bash
npx playwright show-report
```

### Useful variations

By default every test runs three times, once each in Chromium, Firefox and
WebKit. While iterating, it's usually faster to pick one browser:

```bash
npx playwright test --project=chromium
```

Run a single spec file, or only tests whose name matches some text:

```bash
npx playwright test tests/auth.spec.ts
```

```bash
npx playwright test -g "renders without crashing"
```

Watch the browser while the tests run:

```bash
npx playwright test --project=chromium --headed
```

Open the interactive UI mode, where you can pick tests, re-run them on save,
and step through each action (this is what `npm test` does):

```bash
npx playwright test --ui
```

Step through one test in the Playwright Inspector:

```bash
npx playwright test tests/auth.spec.ts --project=chromium --debug
```

### Matching what CI does

CI runs the tests against a production build served by `vite preview`, not the
dev server, because the dev server slows down when many tests run in parallel.
If a test passes locally but fails in CI (or the other way round), try the CI
setup. Stop `npm start` first, since both use port 3000:

```bash
npx vite build && npx vite preview --port 3000 --strictPort
```

Then run `npx playwright test` in another terminal. CI also retries failed
tests up to twice and records a trace on the retry; you can download the
`playwright-report` artifact from the failed GitHub Actions run and open it
with `npx playwright show-report <unzipped-folder>`.

### Writing new tests

Import `test` from `./helpers/test` instead of from `@playwright/test`, so your
test gets the mocked network setup described above:

```ts
import { expect } from "@playwright/test";
import test from "./helpers/test";
import mockRequests from "./helpers/mocks";

test("shows the home page", async ({ page }) => {
  await mockRequests(page);
  await page.goto("/");
  await expect(page.getByText("Learn about this site")).toBeVisible();
});
```

Files in `tests/helpers/` are shared helpers, not specs, and Playwright skips
them.

### `npm run build`

Builds the app for production to the `build` folder.<br>
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br>
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (Webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: https://facebook.github.io/create-react-app/docs/code-splitting

### Analyzing the Bundle Size

This section has moved here: https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size

### Making a Progressive Web App

This section has moved here: https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app

### Advanced Configuration

This section has moved here: https://facebook.github.io/create-react-app/docs/advanced-configuration

### Deployment

This section has moved here: https://facebook.github.io/create-react-app/docs/deployment

### `npm run build` fails to minify

This section has moved here: https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify
