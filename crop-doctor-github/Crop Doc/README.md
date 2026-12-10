# 🌾 Crop Doctor

A free, single-page web app that helps farmers identify crop diseases and what to do about them, in **English, Tamil, Telugu, Kannada and Malayalam**.

## Features
- Searchable disease guide (search in any of the five languages) with crop filters
- **Photo diagnosis**: use the built-in camera or upload a photo; Google Gemini (vision AI) names the likely problem and treatment in the selected language
- **Read-aloud** of the diagnosis using the phone's built-in voices
- Practice images for trying the flow (drawings, not real photos)
- No build step, no dependencies: one `index.html`

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
The camera only works on `https://` or `localhost`.

## Deploy to GitHub Pages
1. Push this repo to GitHub (default branch `main`).
2. Go to **Settings → Pages → Source: GitHub Actions**.
3. Push again; the included workflow publishes the site at `https://<you>.github.io/<repo>/`.

## Turn on photo diagnosis (Google Gemini)
Photo diagnosis calls the Gemini API, which needs a key from [Google AI Studio](https://aistudio.google.com/apikey). Pick one:

**A. Personal use (quickest):** open the site, expand *Developer setting: Gemini API key*, paste your key. It is stored only in that browser's localStorage. Do not hand a site set up this way to the public.

**B. Public site (recommended):** deploy the proxy so your key never reaches the browser.
1. Edit `ALLOWED_ORIGINS` in `proxy/worker.js` to your Pages origin.
2. `cd proxy && npx wrangler deploy` (add a `wrangler.toml` with `name` and `main = "worker.js"`).
3. `npx wrangler secret put GEMINI_API_KEY`
4. Put the Worker URL in `config.js` as `proxyUrl`, commit, push.

The model is set in `config.js` (default `gemini-3.5-flash`) and in `proxy/worker.js`; change both if Google retires or renames it.

## Add or fix diseases
Edit the `D` array in `index.html`. Every field is an array ordered **English, Tamil, Telugu, Kannada, Malayalam**:
```js
{c:"rice", d:[name x5], s:[symptoms x5], t:[treatment x5]}
```
New crops go in the `CROP` object. Translations should be reviewed by native-speaking agriculture experts.

## Important
- Diagnoses are AI guesses from one photo, not a lab test. The app tells farmers to confirm with their local agriculture officer or Krishi Vigyan Kendra before spraying chemicals.
- Treatment tips are general guidance; confirm products and doses locally.
- The developer-setting labels are English only.

## License
MIT
