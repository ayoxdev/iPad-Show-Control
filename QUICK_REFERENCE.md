# Aide-mémoire

## Commandes

```bash
npm install
npm start
npm run dev
DEBUG=1 npm start
./install.sh
node helpers.js --list-scenes
```

## URLs (port 9326)

| | |
|--|--|
| Accueil | `/` |
| Admin | `/admin` |
| Mobile | `/mobile` |
| Dashboard | `/dashboard` |
| Editor | `/editor` |
| Display N | `/display/N` |

## Raccourcis `/admin`

| Touche | Action |
|--------|--------|
| `1`–`9` | Déclenche la N‑ième scène de la liste affichée |
| `T` | Test de synchronisation |
| `Espace` | Fallback tous devices |

## API courte

```
GET  /api/devices
GET  /api/scenes
GET  /api/status
POST /api/scene/:id
POST /api/scene/:id/preload
POST /api/scenes
PUT  /api/scene/:id
DELETE /api/scene/:id
POST /api/content
POST /api/content/:id/fallback
POST /api/all/fallback
```

## Types de contenu

```
color          { "type":"color", "value":"#ff0000" }
text           { "type":"text", "value":"Hello" }
image          { "type":"image", "src":"/assets/images/x.jpg" }
video          { "type":"video", "src":"/assets/videos/x.mp4" }
overlay-image  { "type":"overlay-image", "src":"...", "duration":1500 }
```

## Scènes livrées

`scene_opening` · `scene_closed` · `scene_closed_overlay` · `scene_trio_images` · `scene_video` · `scene_blue` · `scene_green` · `scene_red` · `scene_black_screen` · `scene_white_screen` · `test_sync_red|green|blue|white`

## Assets versionnés

- `/assets/fallback.svg`
- `/assets/images/close.jpg`

## Config utile (`server/config.js`)

| Clé | Défaut |
|-----|--------|
| `PORT` | `9326` |
| `FALLBACK_IMAGE` | `/assets/fallback.svg` |
| `PING_INTERVAL` | 5 s |
| `STALE_TIMEOUT` | 20 s |
