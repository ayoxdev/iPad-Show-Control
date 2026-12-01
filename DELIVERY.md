# Contenu livré (dépôt)

Ce qui est **versionné** et utilisable après clone + `npm install`.

## Application

- Serveur Node (`server/index.js`, `config.js`, `devices.json`)
- Interfaces : accueil, admin, mobile, dashboard, editor, display
- Service Worker + manifests
- Helpers CLI + `install.sh`

## Scènes de test / démo

- Opening, closed, closed overlay
- Trio images, video (exemples — médias vidéo à fournir en local)
- Transitions couleur (bleu, vert, rouge, noir, blanc)
- `test_sync_red|green|blue|white`

## Assets

- `server/public/assets/fallback.svg`
- `server/public/assets/images/close.jpg`
- Dossier `videos/` (vide côté git, `.gitkeep` seulement)

## Documentation

README, START_HERE, QUICKSTART, API, STRUCTURE, DEVELOPMENT, EXAMPLES, QUICK_REFERENCE, CHECKLIST, et les résumés associés.

## Non inclus dans le remote

- Scènes spectacle perso (`scene_a*`, `scene_b*`, `scene_coucou`)
- Vidéos / images spectacle  
  → peuvent rester uniquement en local grâce à `.gitignore`

## Pour faire tourner la livraison

```bash
git clone https://github.com/ayoxdev/iPad-Show-Control.git
cd iPad-Show-Control
npm install
npm start
```

Puis suivre [START_HERE.md](START_HERE.md).
