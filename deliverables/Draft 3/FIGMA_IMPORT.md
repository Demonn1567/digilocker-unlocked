# Importing the live screens into Figma

The brief recommends Figma. Our screens are built in code, so we import them as **editable Figma frames** with the **html.to.design** plugin (by ‹div›RIOTS). Every layer, text and colour comes in as real Figma objects you can annotate, comment on and present.

## Steps
1. Run the prototype: `pnpm dev` (or use the deployed URL).
2. In Figma: **Resources → Plugins → search "html.to.design" → Run**.
3. Choose **Import from URL**. Paste a screen URL from the table below.
4. Settings: viewport **390 × 844** for mobile (`M/…`), **1440 × 900** for desktop (`D/…`); theme **Light**; turn on **"Import styles as local styles"**.
5. Rename the created frame exactly as in the *Frame* column (it matches the code, the wireframes and the report).
6. Arrange frames on a page per Draft: `Draft 3`, `Draft 4`. Use Figma's **Prototype** tab to link frames if you want to present a Figma click-through. The coded prototype stays the source of truth for testing.

> html.to.design imports a URL **in its default state**. For states inside a flow (share step 2, the resolver, success), use the deep links and `?state=` URLs below, or import screenshots from `screens/` as image frames.

| Frame | URL path |
|---|---|
| `M/Splash` | `/m` |
| `M/Welcome` | `/m/welcome` |
| `M/Signin` | `/m/signin` |
| `M/OTP` | `/m/otp` |
| `M/Home` | `/m/home` |
| `M/Home/Loading` · `Empty` · `Offline` · `Error` | `/m/home?state=loading` (and `empty`, `offline`, `error`) |
| `M/Doc` | `/m/doc/aadhaar` |
| `M/Doc/Uploaded` | `/m/doc/passport-scan` |
| `M/Search` | `/m/search` |
| `M/Get/Step-1` | `/m/get` |
| `M/Get/Step-2` | `/m/get?type=class12` |
| `M/Access` | `/m/access` |
| `M/Academic` | `/m/academic` |
| `M/Settings` | `/m/settings` |
| `M/Notifications` | `/m/notifications` |
| `M/Help` | `/m/help` |
| `D/Home` | `/d` |
| `D/Doc` | `/d/doc/class10` |
| `D/Get` | `/d/get` |
| `D/Access` | `/d/access` |
| `M/Share/Step-1…4`, `M/Get/Mismatch`, `M/Get/Success`, `M/Access/Revoke` | import from `screens/mobile/*.png` |

Design tokens for Figma variables are listed with hex values on `/system` and in `packages/design-tokens/src/contrast-report.json` (`hex.light`, `hex.dark`, `hex.category`).
