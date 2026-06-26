FROM caddy:2.8-alpine

WORKDIR /usr/share/caddy

COPY Caddyfile /etc/caddy/Caddyfile
COPY . /usr/share/caddy

EXPOSE 80
