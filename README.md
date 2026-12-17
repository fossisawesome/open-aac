# Open AAC

A free, open-source **AAC (augmentative and alternative communication) board** that runs in any modern browser, installs like an app and works offline.

**Use it:** https://fossisawesome.github.io/open-aac/

Tap words to build a message, then tap **Speak** to say it aloud with the device's own voice. No account, no ads and no tracking: everything is stored on the device.

## Features

- **Word board** with about 230 words in 11 groups: Core, Social, Feelings, People, Actions, Food, Places, School, Describe, Little words and Questions.
- **Sentence strip** that builds a message. Tap the strip or **Speak** to say it, **Back** to remove the last word, **Clear** to start again.
- **Quick words** (Yes, No, Help, Stop) that are always on screen and speak straight away.
- **Text to speech** with the browser's Web Speech API. Choose a voice, speed and pitch in Settings.
- **Colour coding** by kind of word, based on the modified Fitzgerald Key (people yellow, actions green, describing words blue, things orange, social pink, questions purple, little words white, "no" words red).
- **Edit mode** to hide words a learner doesn't need yet and add your own words with an emoji symbol. Changes are saved on the device.
- **Three button sizes** for different motor needs and screen sizes.
- **Installable web app** with an offline cache, so it keeps working without Wi-Fi once it has loaded.
- **Accessible**: real buttons, large touch targets, full keyboard use (arrow keys move between word groups), visible focus, screen reader labels, and support for reduced motion and high contrast.

Symbols are emoji, so they look like the emoji on each device.

## Install it as an app

- **Chrome, Edge or Android:** open the site and choose **Install** (in the address bar, the browser menu, or the app's own Install button).
- **iPhone or iPad:** open the site in Safari, tap **Share**, then **Add to Home Screen**.

## Develop

You need Node.js 20 or newer.

```sh
npm install
npm run dev      # start a local server
npm run check    # type-check the Svelte and TypeScript code
npm run build    # build into dist/
npm run preview  # serve the built site
```

The site is built for the `/open-aac/` path on GitHub Pages. To serve it from the root of a domain, build with `BASE_PATH=/ npm run build`.

### Project layout

- `src/lib/vocab.ts`: the built-in words and groups. Edit this to change the default board.
- `src/lib/speech.ts`: text to speech.
- `src/App.svelte` and `src/lib/*.svelte`: the interface.
- `vite.config.ts`: build settings, web app manifest and service worker (via `vite-plugin-pwa`).
- `.github/workflows/deploy.yml`: builds and publishes to GitHub Pages on every push to `main`.

## Built with

[Svelte 5](https://svelte.dev), [TypeScript](https://www.typescriptlang.org), [Vite](https://vite.dev) and [vite-plugin-pwa](https://vite-pwa-org.netlify.app).

## License

Open AAC is free software under the [GNU General Public License v3.0](LICENSE). You can use, share and change it, and any changed version you share must also be released under the GPL v3.
