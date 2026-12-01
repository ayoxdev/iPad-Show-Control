# Summary

**iPad Show Control** synchronise plusieurs écrans web (iPads) depuis un PC.

- Serveur local port **9326**
- Scènes JSON → Socket.IO → `/display/:id`
- Régie via `/admin` (aussi `/mobile`, `/dashboard`, `/editor`)
- Repo : scènes de test + `fallback.svg` + `close.jpg`
- Médias / scènes spectacle : locaux, non versionnés

## Utilisation minimale

```bash
npm install && npm start
# PC  → http://localhost:9326/admin
# iPad → http://<IP>:9326/display/1
```

Bouton **Tester la synchronisation** pour valider le setup.

Docs détaillées : [README.md](README.md) · [QUICKSTART.md](QUICKSTART.md) · [API.md](API.md)
