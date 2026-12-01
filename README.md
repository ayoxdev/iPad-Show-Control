# iPad Show Control

Contrôle synchronisé de plusieurs iPads (ou navigateurs) depuis un PC, pour un spectacle ou une démo.

Un serveur Node.js envoie des **scènes** (couleurs, texte, images, vidéos, overlays) en temps réel via Socket.IO. Chaque iPad ouvre une page `/display/:id` et affiche le contenu qui lui est destiné.

## Démarrage rapide

```bash
npm install
npm start
```

Le serveur écoute sur le port **9326** (toutes les interfaces).

| Rôle | URL |
|------|-----|
| Accueil | `http://<IP>:9326/` |
| Admin (PC) | `http://<IP>:9326/admin` |
| Admin mobile | `http://<IP>:9326/mobile` |
| Dashboard | `http://<IP>:9326/dashboard` |
| Éditeur de scènes | `http://<IP>:9326/editor` |
| iPad 1 / 2 / 3 | `http://<IP>:9326/display/1` (idem `/2`, `/3`) |

Remplace `<IP>` par l’adresse locale du PC (affichée au démarrage du serveur). Les iPads doivent être sur le **même réseau Wi‑Fi**.

## Utilisation typique

1. Lance le serveur sur le PC de régie.
2. Sur chaque iPad, ouvre `/display/1`, `/display/2`, `/display/3` (Safari).
3. Optionnel : ajoute la page à l’écran d’accueil (PWA plein écran via le manifest dynamique).
4. Sur le PC, ouvre `/admin`.
5. Clique une scène, ou utilise **Tester la synchronisation**.
6. `Espace` envoie le fallback sur tous les écrans.

## Contenu du dépôt

### Interfaces

- `admin.html` — déclenchement des scènes, statut devices, preload, test sync, raccourcis
- `mobile.html` — même idée, optimisé tactile
- `dashboard.html` — monitoring (connexion, dernière scène, uptime)
- `editor.html` — création / édition de scènes JSON
- `display.html` — client iPad (WebSocket + Service Worker + fallback)

### Scènes livrées (test / démo)

| ID | Catégorie | Rôle |
|----|-----------|------|
| `scene_opening` | Début/Fin | Texte + couleur |
| `scene_closed` | Début/Fin | Image close |
| `scene_closed_overlay` | Début/Fin | Overlay séquentiel (volet) |
| `scene_trio_images` | Contenu | Exemple image / fallback / vidéo |
| `scene_video` | Contenu | Exemple vidéo |
| `scene_blue` / `green` / `red` | Transitions | Couleur unie |
| `scene_black_screen` / `white_screen` | Transitions | Noir / blanc |
| `test_sync_*` | Tests | Sync rouge → vert → bleu → blanc |

### Assets versionnés

- `/assets/fallback.svg` — image de secours
- `/assets/images/close.jpg` — visuel “closed”
- `/assets/videos/` — dossier présent (médias perso en local uniquement)

Les scènes spectacle (`scene_a*`, `scene_b*`, `scene_coucou`) et les vidéos perso sont **ignorées par git** : elles restent sur ta machine, pas sur le remote.

## Format d’une scène

Fichier JSON dans `server/scenes/` :

```json
{
  "id": "scene_blue",
  "label": "Bleue",
  "category": "Transitions",
  "description": "Bleu sur les 3 écrans",
  "devices": {
    "1": { "type": "color", "value": "#0000FF" },
    "2": { "type": "color", "value": "#0000FF" },
    "3": { "type": "color", "value": "#0000FF" }
  }
}
```

Types de contenu supportés côté display :

| `type` | Champs | Effet |
|--------|--------|--------|
| `color` | `value` (hex) | Fond uni |
| `text` | `value` | Texte centré |
| `image` | `src` | Image plein écran |
| `video` | `src` | Vidéo |
| `overlay-image` | `src`, `duration` | Volet overlay |
| `overlay-outro` | `duration` | Remontée du volet (envoyé par le serveur) |

Place tes médias dans `server/public/assets/images/` ou `.../videos/`, puis référence-les avec un chemin absolu web (`/assets/...`).

## Devices

Configurés dans `server/devices.json` (par défaut 3 devices). Ajoute un device :

```json
{ "id": 4, "label": "Device 4", "description": "4" }
```

Puis ouvre `http://<IP>:9326/display/4`.

## Documentation

| Fichier | Contenu |
|---------|---------|
| [START_HERE.md](START_HERE.md) | Point d’entrée |
| [QUICKSTART.md](QUICKSTART.md) | Installation + premier test |
| [API.md](API.md) | REST + WebSocket |
| [STRUCTURE.md](STRUCTURE.md) | Arborescence |
| [EXAMPLES.md](EXAMPLES.md) | Exemples curl / scènes |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Étendre le projet |
| [QUICK_REFERENCE.md](QUICK_REFERENCE.md) | Aide-mémoire |
| [CHECKLIST.md](CHECKLIST.md) | Avant spectacle / démo |

## Scripts

```bash
npm start          # serveur
npm run dev        # serveur avec --watch
./install.sh       # npm install + rappel des URLs
node helpers.js    # CLI (devices, scènes, validation JSON)
```

## Prérequis

- Node.js 18+ recommandé
- PC et iPads sur le même réseau local
- Safari sur iPad (idéal pour plein écran / PWA)
