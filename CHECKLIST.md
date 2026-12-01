# Checklist

## Avant d’installer

- [ ] Node.js installé (`node -v`)
- [ ] PC de régie sur le Wi‑Fi spectacle
- [ ] iPads chargés, Wi‑Fi connu, mode Ne pas déranger si besoin

## Installation

- [ ] `npm install` OK
- [ ] `npm start` affiche l’IP locale et le port 9326
- [ ] Firewall autorise les connexions entrantes sur ce port

## Connexion écrans

- [ ] `/display/1`, `/display/2`, `/display/3` ouverts (Safari)
- [ ] Optionnel : ajout à l’écran d’accueil (plein écran)
- [ ] `/admin` ou `/dashboard` montre les 3 devices **connectés**
- [ ] Test sync : couleurs synchronisées

## Contenu

- [ ] Scènes de test listées dans l’admin
- [ ] `fallback.svg` s’affiche avec `Espace` / fallback global
- [ ] Si tu utilises `scene_closed*` : `close.png` présent **ou** `src` pointant vers `close.jpg`
- [ ] Médias locaux (vidéos/images) bien sous `server/public/assets/`
- [ ] Preload fait pour les scènes lourdes

## Pendant la démo / le spectacle

- [ ] Admin ouvert et au premier plan (raccourcis clavier)
- [ ] Dashboard accessible en secours
- [ ] Plan B : `Espace` = fallback ; `scene_black_screen` = noir

## Après

- [ ] Arrêter le serveur (`Ctrl+C`)
- [ ] Vérifier que les médias perso non voulus sur GitHub restent ignorés (`.gitignore`)
