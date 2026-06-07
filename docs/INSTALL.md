# Installation Guide

## Prerequisites

- Node.js 18+ (for manual install)
- Docker & Docker Compose (for Docker install)
- SMTP server for email notifications (optional)
- Twilio account for SMS notifications (optional)

## Docker Install (Recommended)

The fastest way to get Vaxtrax running:

```bash
git clone https://github.com/fpostigog/vaxtrax.git
cd vaxtrax
docker-compose up -d
```

This starts:
- Frontend on port `3000`
- Backend API on port `3001`
- SQLite database persisted in a Docker volume
- Uploaded photos persisted in a Docker volume

Visit `http://localhost:3000`

## Manual Install

### 1. Clone the repository

```bash
git clone https://github.com/fpostigog/vaxtrax.git
cd vaxtrax
```

### 2. Install backend dependencies

```bash
cd backend
npm install
npm run build
```

### 3. Configure environment variables

Create a `.env` file in the `backend` directory:

```env
NODE_ENV=production
PORT=3001
DB_PATH=./data/vaxtrax.db
UPLOAD_DIR=./uploads

# Optional: Email notifications
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=vaxtrax@yourdomain.com

# Optional: SMS notifications
TWILIO_SID=your-twilio-sid
TWILIO_TOKEN=your-twilio-token
TWILIO_FROM=+123****7890

# Optional: Push notifications
VAPID_PUBLIC_KEY=your-vapid-public-key
VAPID_PRIVATE_KEY=your-vapid-private-key
VAPID_SUBJECT=mailto:vaxtrax@yourdomain.com

# Notification schedule (days before due date)
NOTIFICATION_DAYS_BEFORE=7,1
```

### 4. Initialize database

```bash
npm run migrate
```

### 5. Start the backend

```bash
npm start
```

### 6. Install and start frontend

In a new terminal:

```bash
cd ../frontend
npm install
npm run build
npm run preview
```

The frontend will be available at `http://localhost:3000`

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | API server port (default: 3001) |
| `DB_PATH` | No | SQLite database file path |
| `UPLOAD_DIR` | No | Directory for uploaded photos |
| `SMTP_HOST` | No | SMTP server hostname |
| `SMTP_PORT` | No | SMTP server port (default: 587) |
| `SMTP_USER` | No | SMTP username |
| `SMTP_PASS` | No | SMTP password or app password |
| `SMTP_FROM` | No | From address for emails |
| `TWILIO_SID` | No | Twilio account SID |
| `TWILIO_TOKEN` | No | Twilio auth token |
| `TWILIO_FROM` | No | Twilio phone number |
| `VAPID_PUBLIC_KEY` | No | Web Push VAPID public key |
| `VAPID_PRIVATE_KEY` | No | Web Push VAPID private key |
| `VAPID_SUBJECT` | No | Web Push VAPID subject |
| `NOTIFICATION_DAYS_BEFORE` | No | Days before due to notify (default: 7,1) |
| `CORS_ORIGIN` | No | Frontend URL for CORS |

## SSL / HTTPS

For production, place Vaxtrax behind a reverse proxy (Nginx, Caddy, or Traefik) with SSL termination.

### Nginx example

```nginx
server {
    listen 443 ssl;
    server_name vaxtrax.yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3000;
    }

    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }

    location /uploads {
        proxy_pass http://localhost:3001;
    }
}
```

## Troubleshooting

**"Cannot connect to backend"**
- Check that the backend is running on port 3001
- Verify `CORS_ORIGIN` matches your frontend URL
- Check firewall rules

**"OCR not working"**
- Tesseract.js requires the English trained data. The first scan downloads ~10MB of data.
- Ensure the server has internet access for the initial download

**"Emails not sending"**
- Verify SMTP settings in `.env`
- For Gmail, use an App Password (not your regular password)
- Check backend logs for specific error messages

**"SMS not sending"**
- Verify Twilio credentials
- Ensure your Twilio number is verified and active
- Check Twilio console for delivery errors
