# Contributing to Vaxtrax

Thank you for considering contributing to Vaxtrax! We welcome contributions from the community.

## Development Setup

### Prerequisites

- Node.js 18+
- Git

### 1. Fork and clone

```bash
git clone https://github.com/YOUR_USERNAME/vaxtrax.git
cd vaxtrax
```

### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Start development servers

Backend:
```bash
cd backend
npm run dev
```

Frontend (in another terminal):
```bash
cd frontend
npm run dev
```

### 4. Run tests

```bash
cd backend
npm test
```

```bash
cd frontend
npm test
```

## Code Style

- TypeScript strict mode enabled
- Use meaningful variable names
- Add comments for complex logic
- Follow existing file structure

## Pull Request Process

1. Create a new branch for your feature/fix
2. Make your changes with clear commit messages
3. Update documentation if needed
4. Test your changes thoroughly
5. Submit a PR using our template

## Areas for Contribution

- **OCR Improvements** - Better document parsing, support for more languages
- **UI/UX** - Design improvements, accessibility, mobile experience
- **Calendar Integrations** - Direct Google Calendar/Outlook API integration
- **Notifications** - New notification channels (WhatsApp, Telegram, Discord)
- **Testing** - Unit tests, integration tests, e2e tests
- **Documentation** - Translations, tutorials, examples
- **Docker** - Multi-arch images, Kubernetes configs, ARM support

## Reporting Issues

- Use the issue tracker
- Include steps to reproduce
- Include environment details (OS, browser, Node version)
- Include screenshots if applicable

## Code of Conduct

Be respectful and constructive. We are all here to build something useful for pet owners.
