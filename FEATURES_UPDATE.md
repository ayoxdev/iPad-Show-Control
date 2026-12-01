# Fonctionnalités

État actuel du code dans ce dépôt.

## Temps réel

- Socket.IO entre serveur, displays et UIs
- Rooms `display-<id>` et `ui`
- Renvoi du dernier contenu à la reconnexion d’un iPad
- Mesure de ping (`ping-measure`) visible côté admin/dashboard
- Watchdog : déconnexion forcée des sockets “zombies”

## Régie

- **Admin** (`/admin`) : scènes par catégorie, preload, test sync, fallback, raccourcis
- **Mobile** (`/mobile`) : contrôle tactile
- **Dashboard** (`/dashboard`) : monitoring devices / dernière scène
- **Editor** (`/editor`) : créer ou modifier des scènes via l’API

## Scènes

- Un fichier JSON = une scène
- Catégories utilisées : `Début/Fin`, `Contenu`, `Transitions`, `Tests`
- CRUD API : `POST /api/scenes`, `PUT` / `DELETE /api/scene/:id`
- Trigger : `POST /api/scene/:id`
- Preload assets : `POST /api/scene/:id/preload`

## Affichage iPad

- Page `/display/:id`
- Types : couleur, texte, image, vidéo, overlay
- Fallback automatique après déconnexion (grace period) + fallback forcé
- Service Worker (`sw.js`)
- Manifest dynamique `/manifest/:id.json` pour PWA plein écran

## Overlay “closed”

- `scene_closed_overlay` : descente séquentielle du volet
- Changement vers une autre scène : outro overlay séquentiel puis nouveau contenu

## Contenu livré pour tester

- Scènes couleur / sync / opening / closed / trio / video
- Assets : `fallback.svg`, `close.jpg`

## Hors dépôt (local possible)

- Scènes spectacle `scene_a*` / `scene_b*` / `coucou`
- Vidéos et images associées  

Elles fonctionnent dès qu’elles sont présentes sur le disque ; git les ignore.
