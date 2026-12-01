# Commencer ici

Ce projet pilote 3 écrans (iPads) depuis un PC via un serveur local.

## En 3 minutes

```bash
npm install
npm start
```

1. Note l’IP affichée dans le terminal (ex. `192.168.1.20`).
2. Sur le PC : ouvre `http://localhost:9326/admin`.
3. Sur chaque iPad : ouvre `http://192.168.1.20:9326/display/1` (puis `/2`, `/3`).
4. Dans l’admin, clique **Tester la synchronisation**.

Si les 3 écrans changent de couleur en même temps, c’est bon.

## Ensuite

- [QUICKSTART.md](QUICKSTART.md) — détail installation / réseau / PWA
- [README.md](README.md) — vue d’ensemble
- [EXAMPLES.md](EXAMPLES.md) — créer une scène et l’envoyer en curl
- [CHECKLIST.md](CHECKLIST.md) — avant une démo

## Pages utiles

| Page | Usage |
|------|--------|
| `/admin` | Régie principale |
| `/mobile` | Régie depuis un téléphone |
| `/dashboard` | Voir qui est connecté |
| `/editor` | Créer une scène sans éditer le JSON à la main |
| `/display/N` | Écran numéro N |

## Contenu “spectacle” vs “test”

Le dépôt contient surtout des **scènes de test** + `fallback.svg` + `close.jpg`.

Tes scènes / vidéos perso peuvent vivre en local (voir `.gitignore`) sans être poussées sur GitHub.
