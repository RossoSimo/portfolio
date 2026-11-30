# Deploying on the home server (Debian + Docker)

The site is a static export: the Docker image builds it with Node, then serves the files with nginx. A `cloudflared` container connects outward to Cloudflare, which handles HTTPS for `simonerosso.com` — no router ports are opened. The site container publishes no host ports, so it can't clash with other services on the server.

```text
visitor ──HTTPS──▶ Cloudflare ◀──tunnel (outbound)── cloudflared ──HTTP──▶ portfolio (nginx :80)
```

## 1. Install Docker (once)

```sh
sudo apt update && sudo apt install -y ca-certificates curl git
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  | sudo tee /etc/apt/sources.list.d/docker.list
sudo apt update && sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo usermod -aG docker "$USER"   # log out and back in afterwards
```

## 2. Create the Cloudflare Tunnel (once)

1. `simonerosso.com` must use Cloudflare's nameservers (add the site in the Cloudflare dashboard and switch the nameservers at your registrar).
2. Dashboard → **Zero Trust → Networks → Tunnels → Create a tunnel** → type **Cloudflared**, name it `portfolio`.
3. On the install step, choose **Docker** and copy only the token (the long string after `--token`). Don't run the command shown.
4. **Public hostnames** → add:
   - `simonerosso.com` → Service `HTTP` → URL `portfolio:80`
   - `www.simonerosso.com` → Service `HTTP` → URL `portfolio:80`
   (`portfolio` is the Compose service name; cloudflared reaches it over the Compose network.)
5. SSL/TLS → set **Always Use HTTPS** on.

## 3. Get the code and start it

```sh
git clone <repo-url> ~/portfolio
cd ~/portfolio
echo "TUNNEL_TOKEN=<paste token>" > .env && chmod 600 .env
docker compose up -d --build
docker compose ps                                  # portfolio should show (healthy)
docker compose exec portfolio wget -q --spider http://127.0.0.1/ && echo OK   # expect OK
docker compose logs cloudflared                    # expect "Registered tunnel connection"
```

Then open <https://simonerosso.com>. The tunnel shows as **Healthy** in the dashboard.

## 4. Update after pushing changes

```sh
cd ~/portfolio && git pull && docker compose up -d --build && docker image prune -f
```

`SITE_URL` in `src/lib/seo.tsx` must match the public domain — the sitemap, canonical links and Open Graph URLs are built from it.

## Troubleshooting

**`Bind for 0.0.0.0:<port> failed: port is already allocated`**: another container or service holds that port. This compose file publishes no host ports, so the error means an older compose file or a separate `docker run -p` is in play. Find what holds the port:

```sh
docker ps --filter "publish=8080"     # a container?
sudo ss -ltnp 'sport = :8080'         # or a host process?
```

Stop the leftover (`docker rm -f <name>`), then `git pull` and `docker compose up -d --build` again.
