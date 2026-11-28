# Saaba MGU Apps

Custom apps for BMW iDrive 7/8 via MGU Store.

## Apps

- **saaba_example_app** - Example app template

## Installation

### In Car (with MGU Store installed):

1. Settings → Add source
2. Enter: `yourusername/saaba-mgu-apps`
3. Choose: Releases
4. Tap: Check now
5. Find your app under Store → Install

### Via USB (no internet):

```bash
node mgu-install.js usb-repo /path/to/usb github:yourusername/saaba-mgu-apps
```

Plug USB into car and open USB page in MGU Store.

## Development

Each app is in `apps/` folder with:
- `package.json` - App metadata
- `javascript/app.js` - Main code
- `rhmiData/` - Screen definitions
- `icon.png` - App icon (max 128 KB)

## Publishing

1. Build your app
2. Pack as `.tgz`: `tar -czf appname@version.tgz appname@version/`
3. Create GitHub Release
4. Upload `.tgz` file

## Requirements

- Rooted iDrive 7 or 8 unit
- MGU Store installed
- Node 8.16.2 compatible JavaScript

## License

MIT
