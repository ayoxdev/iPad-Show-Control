# API

Base URL : `http://<host>:9326`

Toutes les routes ci-dessous existent dans `server/index.js`.

## REST

### État

#### `GET /api/devices`

État de chaque device (connexion, dernier contenu, ping, durée connectée).

#### `GET /api/scenes`

Liste des scènes lues depuis `server/scenes/*.json`.

#### `GET /api/status`

```json
{
  "lastScene": "scene_blue",
  "lastSceneTime": 1730000000000,
  "serverStartTime": 1730000000000,
  "serverUptime": 12345
}
```

### Scènes

#### `POST /api/scenes`

Crée une scène. Body = JSON complet avec `id` unique.

- `201` créé  
- `409` id déjà existant  

Émet `scenes-updated` aux clients UI.

#### `PUT /api/scene/:sceneId`

Upsert. Le body doit avoir `"id": "<sceneId>"` (identique au paramètre).

#### `DELETE /api/scene/:sceneId`

Supprime `server/scenes/<sceneId>.json`.

#### `POST /api/scene/:sceneId`

Déclenche la scène : envoie `content-update` à chaque display concerné.

Cas spéciaux :

- `scene_closed_overlay` → envoi **séquentiel** (volet qui descend device par device)
- Si la scène précédente était `scene_closed_overlay` → outro overlay puis nouvelle scène

#### `POST /api/scene/:sceneId/preload`

Envoie un événement `preload` aux displays (téléchargement sans affichage). Utile pour images/vidéos.

### Contenu manuel

#### `POST /api/content`

```json
{
  "deviceIds": [1, 2],
  "content": { "type": "color", "value": "#00ff00" }
}
```

`deviceIds` peut être un id seul ou un tableau.

#### `POST /api/content/:deviceId/fallback`

Force le fallback sur un device.

#### `POST /api/all/fallback`

Force le fallback sur tous les devices.

## Pages HTTP

| Route | Fichier |
|-------|---------|
| `/` | `index.html` |
| `/admin` | `admin.html` |
| `/mobile` | `mobile.html` |
| `/dashboard` | `dashboard.html` |
| `/editor` | `editor.html` |
| `/display/:id` | `display.html` |
| `/manifest/:id.json` | Manifest PWA par device |
| `/assets/*` | Fichiers statiques `server/public/assets` |

## WebSocket (Socket.IO)

Connexion : même origine que le serveur (polling puis upgrade WebSocket).

### Clients UI (admin / mobile / dashboard / editor)

Handshake **sans** `deviceId` → room `ui`.

Reçoit notamment :

| Event | Rôle |
|-------|------|
| `device-status-update` | État des devices |
| `scenes-updated` | Liste des scènes à jour |
| `scene-triggered` | Une scène vient d’être lancée |
| `scene-preloaded` | Preload demandé |

Peut envoyer `ping` → reçoit `pong`.

### Clients display (iPads)

Handshake avec `deviceId` (query ou auth) → room `display-<id>`.

Reçoit :

| Event | Payload utile |
|-------|----------------|
| `content-update` | `type`, `src`, `value`, `duration`, `timestamp` |
| `preload` | même idée, sans affichage forcé |
| `fallback` | afficher l’image de secours |
| `pong` / `pong-measure` | keep-alive / latence |

Envoie :

| Event | Rôle |
|-------|------|
| `ping` | keep-alive simple |
| `ping-measure` | timestamp client pour mesurer le ping |

Au reconnect, le serveur renvoie le `lastContent` du device s’il existe.

## Exemples curl

```bash
# Liste des scènes
curl -s http://localhost:9326/api/scenes | jq '.[].id'

# Déclencher une scène
curl -X POST http://localhost:9326/api/scene/scene_blue

# Contenu custom
curl -X POST http://localhost:9326/api/content \
  -H 'Content-Type: application/json' \
  -d '{"deviceIds":[1,2,3],"content":{"type":"text","value":"GO"}}'

# Fallback global
curl -X POST http://localhost:9326/api/all/fallback

# Preload
curl -X POST http://localhost:9326/api/scene/scene_video/preload
```
