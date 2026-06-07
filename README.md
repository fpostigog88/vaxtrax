# Vaxtrax 🐾💉

**Open-source, self-hosted pet vaccine tracker.**

Never miss a vaccine. Add records manually, snap a photo of a vet document, and get automatic reminders via email, SMS, or push notifications.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)
![React](https://img.shields.io/badge/react-18-61DAFB.svg)

---

## ✨ Features

- **📸 Photo Upload** — Snap a picture of a vaccine document; OCR extracts the details automatically
- **📝 Manual Entry** — Quick-add vaccines with date, lot number, vet, and notes
- **📅 Calendar Integration** — Export due dates to Google Calendar, Outlook, or Apple Calendar via `.ics` files
- **🔔 Multi-Channel Notifications** — Email, SMS, and browser push notifications when vaccines are due
- **📱 PWA Support** — Install on your phone, use the camera, and work offline
- **🏠 Self-Hosted** — Your data stays on your server. No third-party cloud required
- **🐕 Multi-Pet** — Track all your pets in one dashboard

---

## 🚀 Quick Start

### Docker (Recommended)

```bash
git clone https://github.com/fpostigog/vaxtrax.git
cd vaxtrax
docker-compose up -d
```

Visit `http://localhost:3000`

### Manual Install

See [docs/INSTALL.md](docs/INSTALL.md) for detailed server setup.

---

## 📸 How It Works

1. **Add your pet** — Name, species, breed, photo
2. **Add a vaccine** — Type it in or upload a photo of the document
3. **OCR magic** — Vaxtrax reads the image and fills the form for you
4. **Confirm & save** — Review the extracted data and save
5. **Get reminded** — Notifications fire before the next due date

---

## 🏗️ Architecture

```
vaxtrax/
├── frontend/     React 18 + TypeScript + Tailwind + PWA
├── backend/      Express + SQLite + OCR + Notifications
├── docs/         Documentation
└── docker-compose.yml
```

---

## 📚 Documentation

- [Installation Guide](docs/INSTALL.md) — Server setup, environment variables, SSL
- [API Reference](docs/API.md) — REST endpoints, request/response schemas
- [Contributing](docs/CONTRIBUTING.md) — How to contribute, dev setup, PR guidelines
- [OCR Configuration](docs/OCR.md) — How to train/customize the document reader
- [Self-Hosting Guide](docs/SELFHOST.md) — Deploy on VPS, Raspberry Pi, or NAS

---

## 🛡️ Security

- No hardcoded credentials. All secrets via environment variables
- SQLite database with file permissions enforcement
- Optional HTTPS/TLS via reverse proxy (Nginx/Caddy/Traefik)
- No external data sharing. All processing stays on your server

---

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for details.

- Bug reports → [Issues](https://github.com/fpostigog/vaxtrax/issues)
- Feature requests → [Discussions](https://github.com/fpostigog/vaxtrax/discussions)
- Pull requests → See our [PR template](.github/PULL_REQUEST_TEMPLATE.md)

---

## 📜 License

MIT License — see [LICENSE](LICENSE)

---

## 💬 Support

- [GitHub Discussions](https://github.com/fpostigog/vaxtrax/discussions)
- [Discord Community](https://discord.gg/vaxtrax) (coming soon)

---

Built with ❤️ for pets everywhere.

Built by [Felipe Postigo](https://www.felipepostigo.com)
