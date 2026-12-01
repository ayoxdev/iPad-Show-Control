# Développement

Stack : **Node.js (ESM)**, **Express**, **Socket.IO**, pages HTML/JS vanilla.

## Lancer en watch

```bash
npm run dev
```

Relance `server/index.js` à chaque modification. Les pages dans `server/public/` sont servies en statique : un refresh navigateur suffit.

## Debug

```bash
DEBUG=1 npm start
```

Active les logs `log()` de `server/config.js` (connexions, scènes, ping).

## Ajouter un device

1. Éditer `server/devices.json` :

```json
{
  "devices": [
    { "id": 1, "label": "Device 1", "description": "1" },
    { "id": 2, "label": "Device 2", "description": "2" },
    { "id": 3, "label": "Device 3", "description": "3" },
    { "id": 4, "label": "Device 4", "description": "4" }
  ],
  "fallbackImage": "/assets/fallback.svg"
}
```

2. Redémarrer le serveur.
3. Ouvrir `/display/4`.
4. Mettre à jour les scènes pour inclure la clé `"4"` dans `devices` si besoin.

## Ajouter une scène

### Option A — Éditeur web

`/editor` → remplir id / label / contenus → save (API `POST` / `PUT`).

### Option B — Fichier JSON

Créer `server/scenes/ma_scene.json` puis recharger l’admin (ou attendre l’event `scenes-updated` si créé via API).

### Option C — CLI

```bash
node helpers.js --create-scene
node helpers.js --list-scenes
node helpers.js --validate-json
```

## Types de contenu à respecter

Côté `display.html`, les types gérés sont notamment : `color`, `text`, `image`, `video`, `overlay-image`, `overlay-outro`.

Nouveau type = modifier `display.html` (apply content) **et** documenter le format JSON.

## Comportement overlay

`scene_closed_overlay` est traité à part dans `POST /api/scene/:sceneId` :

1. Entrée : envoi séquentiel `overlay-image` (durée par device).
2. Sortie vers une autre scène : envoi de la nouvelle scène + `overlay-outro` en séquence inverse.

Si tu ajoutes une autre scène “volet”, il faudra généraliser cette logique (aujourd’hui branchée sur l’id fixe `scene_closed_overlay`).

## Watchdog devices

Toutes les `STALE_CHECK_INTERVAL` (10 s), un device sans activité récente (`STALE_TIMEOUT` 20 s) est déconnecté de force pour forcer un reconnect propre.

Réglages dans `server/config.js`.

## Service Worker

`server/public/sw.js` aide au cache / fallback côté display. Après modification du SW, hard-refresh ou vider le cache Safari sur l’iPad.

## Helpers utiles

```bash
node helpers.js --show-devices
node helpers.js --list-scenes
node helpers.js --help
```

## Bonnes pratiques git

- Ne versionne pas les gros médias spectacle (déjà couverts par `.gitignore`).
- Garde dans le repo les scènes de test + `fallback.svg` + `close.jpg`.
- Après ajout d’une scène de test partageable : vérifie qu’elle n’est pas matchée par les patterns `scene_a[0-9]*` / `scene_b[0-9]*`.
