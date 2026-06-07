# Self-Hosting Guide

## Overview

Vaxtrax is designed for self-hosting. Your data stays on your own server. No external APIs required for core functionality.

## Docker Compose (Recommended)

```bash
git clone https://github.com/fpostigog/vaxtrax.git
cd vaxtrax
docker-compose up -d
```

## Raspberry Pi / ARM

The official images support ARM64. For older Raspberry Pi (ARMv7), build locally:

```bash
cd vaxtrax
docker-compose build
```

## Synology / NAS

1. Install Docker package from Package Center
2. Upload the `docker-compose.yml` to a shared folder
3. Use Container Manager to launch the stack
4. Map ports 3000 and 3001
5. Set up reverse proxy for SSL

## VPS / Cloud

### Requirements
- 1 CPU core
- 512MB RAM minimum (1GB recommended)
- 5GB storage

### Ubuntu / Debian

```bash
# Install Docker
sudo apt update
sudo apt install -y docker.io docker-compose

# Clone and start
sudo git clone https://github.com/fpostigog/vaxtrax.git /opt/vaxtrax
sudo cd /opt/vaxtrax
sudo docker-compose up -d
```

### Reverse Proxy with Caddy

```bash
# Install Caddy
sudo apt install caddy
```

Create `/etc/caddy/Caddyfile`:

```
vaxtrax.yourdomain.com {
    reverse_proxy /api/* localhost:3001
    reverse_proxy /uploads/* localhost:3001
    reverse_proxy /* localhost:3000
}
```

```bash
sudo systemctl reload caddy
```

### SSL with Let's Encrypt

Caddy automatically provisions SSL certificates. For Nginx:

```nginx
server {
    listen 443 ssl;
    server_name vaxtrax.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/vaxtrax.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/vaxtrax.yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
    }
    location /api {
        proxy_pass http://localhost:3001;
    }
    location /uploads {
        proxy_pass http://localhost:3001;
    }
}
```

## Backup

### Database

The SQLite database is at `data/vaxtrax.db` inside the container. Backup:

```bash
# Copy from container
docker cp vaxtrax-backend:/app/data/vaxtrax.db ./backup-vaxtrax.db

# Or use a volume backup
docker run --rm -v vaxtrax-data:/data -v $(pwd):/backup alpine tar czf /backup/vaxtrax-db.tar.gz /data
```

### Photos

Uploaded photos are in `vaxtrax-uploads` volume:

```bash
docker run --rm -v vaxtrax-uploads:/uploads -v $(pwd):/backup alpine tar czf /backup/vaxtrax-uploads.tar.gz /uploads
```

## Updates

```bash
cd vaxtrax
git pull origin main
docker-compose down
docker-compose pull
docker-compose up -d
```

## Monitoring

Health check endpoint: `GET /health`

```bash
curl -f http://localhost:3001/health || echo "Vaxtrax is down"
```

## Uninstall

```bash
cd vaxtrax
docker-compose down -v
rm -rf vaxtrax
```

## Security Checklist

- [ ] Use HTTPS in production
- [ ] Set strong admin credentials if added
- [ ] Keep Docker and host OS updated
- [ ] Restrict firewall to necessary ports
- [ ] Regular backups
- [ ] Use `.env` file, never commit secrets
