#!/usr/bin/env bash
# Puts the website on an Ubuntu/Debian server (Hostinger VPS): nginx + free HTTPS, and a check every
# 5 minutes that rebuilds the site when something new is pushed to GitHub. Safe to run again.
#   curl -fsSL https://raw.githubusercontent.com/TheDevpers/thedevpers/main/deploy/setup.sh | sudo bash
set -euo pipefail

DOMAIN="thedevpers.tech"
REPO="https://github.com/TheDevpers/thedevpers.git"
HOME_DIR="/srv/devpers"
RUN_AS="devpers"

say() { printf '\n==> %s\n' "$*"; }
stop() { printf '\nSTOPPED: %s\n' "$*" >&2; exit 1; }

main() {
  [ "$(id -u)" = 0 ] || stop "please run this as root (add sudo in front of bash)."
  command -v apt-get >/dev/null || stop "this server is not Ubuntu or Debian. Choose Ubuntu 24.04 in Hostinger."
  command -v systemctl >/dev/null || stop "systemd is missing on this server."
  local busy
  busy="$(ss -ltnpH '( sport = :80 or sport = :443 )' 2>/dev/null | grep -v nginx || true)"
  [ -z "$busy" ] || stop "another web server is already using port 80 or 443:
$busy"

  say "Installing the web server"
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -q
  apt-get install -yq nginx git curl ca-certificates xz-utils certbot python3-certbot-nginx

  say "Installing Node.js 22 (builds the website)"
  if ! /opt/node/bin/node -v 2>/dev/null | grep -q '^v22'; then
    local arch tmp line file
    case "$(uname -m)" in x86_64) arch=x64 ;; aarch64) arch=arm64 ;; *) stop "unknown processor $(uname -m)" ;; esac
    tmp="$(mktemp -d)"
    curl -fsSL https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt -o "$tmp/sums"
    line="$(grep "linux-$arch.tar.xz\$" "$tmp/sums")"
    file="${line##* }"
    curl -fsSL "https://nodejs.org/dist/latest-v22.x/$file" -o "$tmp/$file"
    (cd "$tmp" && echo "$line" | sha256sum -c -)
    rm -rf /opt/node && mkdir -p /opt/node
    tar -xJf "$tmp/$file" -C /opt/node --strip-components=1
    rm -rf "$tmp"
  fi

  id "$RUN_AS" >/dev/null 2>&1 || useradd --system --home-dir "$HOME_DIR" --shell /usr/sbin/nologin "$RUN_AS"
  mkdir -p "$HOME_DIR/releases"
  chown -R "$RUN_AS:$RUN_AS" "$HOME_DIR"
  chmod 755 "$HOME_DIR" "$HOME_DIR/releases"

  # Builds the newest version next to the live one, then switches over in one step.
  cat > /usr/local/bin/devpers-update <<UPDATE
#!/usr/bin/env bash
set -euo pipefail
export PATH="/opt/node/bin:\$PATH" HOME="$HOME_DIR" SITE_URL="https://$DOMAIN/"
cd "$HOME_DIR"
exec 9>"$HOME_DIR/.lock"
flock -n 9 || exit 0
[ -d repo/.git ] || git clone -q --depth 1 --branch main "$REPO" repo
cd repo
git fetch -q --depth 1 origin main
new="\$(git rev-parse origin/main)"
if [ "\${1:-}" != "--force" ] && [ -e "$HOME_DIR/live/index.html" ] && [ "\$(cat "$HOME_DIR/live-version" 2>/dev/null)" = "\$new" ]; then
  exit 0
fi
git reset -q --hard "\$new"
npm ci --workspaces --include-workspace-root --no-audit --no-fund
npm run build
[ -s apps/web/dist/index.html ]
out="$HOME_DIR/releases/\$(date +%Y%m%d-%H%M%S)"
cp -r apps/web/dist "\$out"
chmod -R a+rX "\$out"
ln -sfn "\$out" "$HOME_DIR/live.new"
mv -Tf "$HOME_DIR/live.new" "$HOME_DIR/live"
echo "\$new" > "$HOME_DIR/live-version"
ls -1d "$HOME_DIR"/releases/* | head -n -3 | xargs -r rm -rf
echo "Published \$new"
UPDATE

  # Turns on HTTPS as soon as the domain points at this server.
  cat > /usr/local/bin/devpers-https <<HTTPS
#!/usr/bin/env bash
set -euo pipefail
mine="\$(curl -4fsS --max-time 15 https://api.ipify.org)"
points() { curl -fsS --max-time 15 "https://dns.google/resolve?name=\$1&type=A" | grep -q "\"data\":\"\$mine\""; }
if grep -q "ssl_certificate " /etc/nginx/sites-available/devpers && [ -e /etc/letsencrypt/live/$DOMAIN/fullchain.pem ]; then
  exit 0
fi
if ! points $DOMAIN || ! points www.$DOMAIN; then
  echo "$DOMAIN does not point to this server (\$mine) yet. Trying again later."
  exit 0
fi
certbot --nginx -n --agree-tos --register-unsafely-without-email --redirect --keep-until-expiring --cert-name $DOMAIN -d $DOMAIN -d www.$DOMAIN
HTTPS
  chmod 755 /usr/local/bin/devpers-update /usr/local/bin/devpers-https

  say "Building the website (a minute or two)"
  runuser -u "$RUN_AS" -- /usr/local/bin/devpers-update --force

  say "Setting up the web server"
  local v6="" csp
  [ -s /proc/net/if_inet6 ] && v6="listen [::]:80;"
  csp="$(grep -m1 -o 'Content-Security-Policy: .*' "$HOME_DIR/repo/apps/web/public/_headers" | cut -d' ' -f2-)"
  cat > /etc/nginx/sites-available/devpers <<NGINX
server {
    listen 80;
    $v6
    server_name $DOMAIN www.$DOMAIN;
    root $HOME_DIR/live;
    index index.html;
    server_tokens off;
    absolute_redirect off;
    error_page 404 /404.html;

    # www -> plain address (but let the HTTPS certificate check through)
    set \$full \$host\$request_uri;
    if (\$full ~ "^www\.[^/]+/(?!\.well-known/)") {
        return 301 https://$DOMAIN\$request_uri;
    }

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/css application/javascript text/javascript application/json image/svg+xml application/xml text/plain;

    add_header Content-Security-Policy "$csp" always;
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()" always;
    add_header Cross-Origin-Opener-Policy "same-origin" always;

    location ^~ /.well-known/ { try_files \$uri =404; }
    location ~ /\. { return 404; }
    location = /_headers { return 404; }
    # file names here change with every version, so browsers may keep them
    location /assets/ { expires 1y; try_files \$uri =404; }
    location / { expires -1; try_files \$uri \$uri/ =404; }
}
NGINX
  ln -sf /etc/nginx/sites-available/devpers /etc/nginx/sites-enabled/devpers
  rm -f /etc/nginx/sites-enabled/default
  nginx -t
  systemctl enable -q --now nginx
  systemctl reload nginx

  local job
  for job in update https; do
    cat > "/etc/systemd/system/devpers-$job.service" <<UNIT
[Unit]
Description=The Devpers website: $job
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
$([ "$job" = update ] && echo "User=$RUN_AS")
ExecStart=/usr/local/bin/devpers-$job
UNIT
    cat > "/etc/systemd/system/devpers-$job.timer" <<UNIT
[Unit]
Description=The Devpers website: $job every 5 minutes

[Timer]
OnBootSec=2min
OnUnitActiveSec=5min

[Install]
WantedBy=timers.target
UNIT
  done
  systemctl daemon-reload
  systemctl enable -q --now devpers-update.timer devpers-https.timer

  say "Turning on HTTPS"
  /usr/local/bin/devpers-https || echo "HTTPS did not work yet. The server tries again every 5 minutes."

  local ip
  ip="$(curl -4fsS --max-time 15 https://api.ipify.org || hostname -I | awk '{print $1}')"
  printf '\n----------------------------------------------\nDONE. The website is on this server.\nServer IP address: %s\n' "$ip"
  if [ -e "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
    printf 'Open: https://%s\n' "$DOMAIN"
  else
    printf 'Next: point %s to this IP address in Hostinger (A record).\nHTTPS then switches on by itself within about 10 minutes.\n' "$DOMAIN"
  fi
  printf -- '----------------------------------------------\n'
}

# everything is inside main, so a half-finished download can't run half a setup
main "$@"
