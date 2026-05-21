# expo-server-sdk package.json bundle repro

This is a minimal Expo Router API-route repro for `expo-server-sdk` failing after `expo export -p web` when the bundled server route calls `sendPushNotificationsAsync`.

The route at `GET /api/send` imports `Expo` from `expo-server-sdk` and calls `sendPushNotificationsAsync` with a dummy Expo push token. The failure happens before any network request because the bundled SDK code calls `require("../package.json")` to build its User-Agent, but Expo's server export bundles the SDK JavaScript without copying that package metadata file next to the bundled runtime.

## Steps to reproduce

Platform: web.
Environment: exported Expo Router server output, served by `expo-server/adapter/express` in a Node.js production server. This is not Expo Go, a development build, or a native standalone app issue.
Package manager: npm. The lockfile was generated with npm 11.11.0 and Node.js v24.14.1.

1. Clone or open this minimal repro.
2. Install dependencies:

```sh
npm install
```

3. Export the web server build:

```sh
npm run export
```

4. Start the exported server:

```sh
npm run serve
```

5. In another terminal, call the API route that uses `expo-server-sdk`:

```sh
curl http://localhost:3000/api/send
```

Expected: the route should execute `expo-server-sdk` and either send the request to the Expo Push API or return an Expo Push API response/error for the dummy token. It should not fail because of a missing local metadata file.

Actual: the route throws before making the Expo Push API request:

```txt
Error: Cannot find module '../package.json'
Require stack:
- <project>/dist/server/_expo/server/render.js
```

The generated server bundle contains `expo-server-sdk` code that calls `require("../package.json").version`, but `dist/server/_expo/package.json` is not created by the export.
