# Résumé d’implémentation

## Architecture

```
[iPad display/1] ─┐
[iPad display/2] ─┼─ Socket.IO ─► server/index.js ─► rooms display-* / ui
[iPad display/3] ─┘                    │
                                       ├─ lit server/devices.json
                                       ├─ lit server/scenes/*.json
                                       └─ sert server/public/*

[admin / mobile / dashboard / editor] ─ Socket.IO (room ui) + REST /api/*
```

## Modules

| Élément | Implémentation |
|---------|----------------|
| HTTP | Express, static `public/` |
| Temps réel | Socket.IO (polling → websocket) |
| État | `devicesState` + `serverState` en mémoire |
| Scènes | Fichiers JSON, reload à chaque lecture liste / trigger |
| Fallback | Event `fallback` + image `/assets/fallback.svg` |
| Stale sockets | `setInterval` + `STALE_TIMEOUT` |

## Flux “jouer une scène”

1. UI ou curl → `POST /api/scene/:id`
2. Serveur charge les JSON, trouve la scène
3. Pour chaque device de la scène → `content-update` dans `display-<id>`
4. Broadcast `scene-triggered` + `device-status-update` vers `ui`

## Flux display

1. Ouvre `/display/:id` → Socket.IO avec `deviceId`
2. Rejoint `display-<id>`, marquage `isConnected`
3. Reçoit `content-update` / `preload` / `fallback`
4. Envoie `ping-measure` pour la latence

## Points d’extension naturels

- Nouveaux types dans `display.html`
- Plus de devices dans `devices.json` + clés dans les scènes
- Généraliser la logique overlay (aujourd’hui liée à `scene_closed_overlay`)
- Auth / HTTPS derrière un reverse proxy si le réseau l’exige

## Dépendances

Voir `package.json` : `express`, `socket.io`, `cors`. Pas de bundler front.
