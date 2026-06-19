# eCAC Redesign

Chrome extension that modernizes the e-CAC portal (Receita Federal) with a cleaner Gov.br-inspired UI and better usability.

## Install

1. Clone this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select this folder.

## Development

```bash
npm install
npm run build
npm test
```

Rebuild after changing files under `src/`.

## What it changes

- **Home (`Default.aspx`)**: compact header, modern service grid, sidebar cards.
- **Applications (`Aplicacao.aspx`)**: slim app bar and full-height iframe for embedded services (e.g. electronic auctions).

## License

MIT
