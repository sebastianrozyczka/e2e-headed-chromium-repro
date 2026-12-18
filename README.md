# e2e headed Chromium repro

Reproduces how [e2e](https://github.com/e2e-inc/e2e)'s direct-CDP Chromium engine, in a headed run, rejects `requestFullscreen()` in a window without OS focus and upgrades a plain `http://` site to `https://`. No API key is needed. Issue: TBD.

```bash
npm install
npm test
```

`npm test` installs Chromium, then runs `tests/headed-chromium.e2e.ts` with `--headed`. The app is the one page in `server.ts`.

| Test | `npm test` (headed) | `npx e2e run` (headless) |
| --- | --- | --- |
| the first user enters fullscreen while a second user is open | `observed: text "rejected: not granted"` | passes |
| a plain http:// site stays on http:// | `ENGINE_FAILURE: navigation failed: net::ERR_BLOCKED_BY_CLIENT` | passes |

The second test needs network. Chrome does not upgrade `localhost`, IPs, or non-default ports, so it uses httpforever.com, a public site with no HTTPS.

```text
 FAIL  |web| tests/headed-chromium.e2e.ts > the first user enters fullscreen while a second user is open
ASSERTION_FAILED: expect.toHaveText failed
locator: getByRole("status")
expected: text "fullscreen"
observed: text "rejected: not granted" (match count 1)

 FAIL  |web| tests/headed-chromium.e2e.ts > a plain http:// site stays on http://
ENGINE_FAILURE: navigation failed: net::ERR_BLOCKED_BY_CLIENT at http://httpforever.com/
   × network error: GET https://httpforever.com/ net::ERR_BLOCKED_BY_CLIENT
```

Checked with e2e 0.27.0-nightly-20261218142821 and @e2e-dev/web 0.18.0-nightly-20261218142821 from npm, on Node 26 and macOS arm64 (Chrome for Testing 160.0.8195.19). It pins the nightly because e2e 0.26.1 still drives Chromium through Playwright and has no `launch` fixture.
