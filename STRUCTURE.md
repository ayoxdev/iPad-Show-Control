# Structure du projet

```
ipad/
├── package.json              # scripts start / dev, deps Express + Socket.IO
├── package-lock.json
├── install.sh                # npm install + rappel URLs
├── helpers.js                # CLI utilitaire
├── .gitignore                # ignore node_modules + scènes/médias perso
│
├── README.md                 # doc principale
├── START_HERE.md
├── QUICKSTART.md
├── API.md
├── STRUCTURE.md              # ce fichier
├── DEVELOPMENT.md
├── EXAMPLES.md
├── QUICK_REFERENCE.md
├── CHECKLIST.md
├── FEATURES_UPDATE.md
├── IMPLEMENTATION_SUMMARY.md
├── DELIVERY.md
├── SUMMARY.md
├── PROJECT_OVERVIEW.txt
│
└── server/
    ├── index.js              # Express + Socket.IO + API + watchdog
    ├── config.js             # port, timeouts, chemins, fallback
    ├── devices.json          # liste des devices
    ├── scenes/               # une scène = un fichier JSON
    │   ├── scene_opening.json
    │   ├── scene_closed.json
    │   ├── scene_closed_overlay.json
    │   ├── scene_trio_images.json
    │   ├── scene_video.json
    │   ├── scene_blue.json / green / red
    │   ├── scene_black_screen.json / white_screen
    │   └── test_sync_*.json
    └── public/
        ├── index.html
        ├── admin.html
        ├── mobile.html
        ├── dashboard.html
        ├── editor.html
        ├── display.html
        ├── sw.js                 # Service Worker
        ├── manifest.json         # manifest générique
        └── assets/
            ├── fallback.svg
            ├── images/
            │   └── close.jpg
            └── videos/
                └── .gitkeep      # vidéos perso en local seulement
```

## Rôles des fichiers clés

| Fichier | Rôle |
|---------|------|
| `server/index.js` | Serveur, API REST, rooms Socket.IO, trigger de scènes |
| `server/config.js` | `PORT` (9326), ping, stale timeout, chemin fallback |
| `server/devices.json` | IDs / labels des iPads |
| `server/scenes/*.json` | Définition des scènes |
| `server/public/display.html` | Client écran |
| `server/public/admin.html` | Régie |
| `helpers.js` | Lister devices/scènes, valider JSON, scaffold de scène |

## Assets locaux (hors git)

Via `.gitignore`, restent en local s’ils existent :

- `server/scenes/scene_a*.json`, `scene_b[0-9]*.json`, `scene_coucou.json`
- images `A*` / `B*`
- toutes les vidéos sous `server/public/assets/videos/` (sauf `.gitkeep`)
- `close.png`

Le serveur les sert quand même s’ils sont présents sur le disque.
