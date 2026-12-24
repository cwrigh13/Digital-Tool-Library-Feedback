# Digital Tool Library Feedback

A multilingual feedback form prototype for a library's Digital Tool Library (a lending collection of tools and technology). Customers choose one of three kinds of feedback:

- report a problem with an item (item name, optional barcode, details)
- suggest an item for the collection
- share a link to something they made with an item

> **Prototype.** This is a portfolio prototype, not an official Georges River Council or Georges River Libraries service. **The form does not send or save anything.** On submit, the entries are written to the browser console and the page tells the user that nothing was sent.

Live page: https://cwrigh13.github.io/Digital-Tool-Library-Feedback/ (served from the `main` branch)

## Languages

English, Mandarin, Cantonese, Nepali, Greek, Arabic (right to left), Macedonian, Spanish, Italian and Indonesian. Choosing a language changes the page text and sets the page language and direction for screen readers. The translations have not been reviewed by native speakers.

## Run it locally

It is a single static page (`index.html`, `index.css`) with no build step. It loads Tailwind CSS from the Tailwind Play CDN, so it needs an internet connection.

Either open `index.html` in a browser, or run a local server:

```bash
git clone https://github.com/cwrigh13/Digital-Tool-Library-Feedback.git
cd Digital-Tool-Library-Feedback
npm install
npm run dev
```

Vite prints the local address (usually http://localhost:5173).

## Publishing

GitHub Pages serves `index.html` from the root of the `main` branch (Settings > Pages > Deploy from a branch). No build is needed. GitHub Actions is turned off for this account, so nothing else runs on push.

## Accessibility

- Page language and direction follow the chosen language; language and feedback-type buttons report their selected state.
- Errors are announced (`role="alert"`); the confirmation receives focus.
- The barcode help dialog takes focus, closes with Escape and returns focus to the help button.

## Not built

- Sending feedback anywhere (email, a form service or a database).
- Staff view of submitted feedback.

## Author

Built by [Court Laszlo Wright](https://www.cwrigh13.com/).

## Licence

MIT. See [LICENSE](LICENSE).
