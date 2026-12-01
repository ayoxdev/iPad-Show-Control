# Quickstart

## 1. Installer

```bash
cd ipad
npm install
# ou
./install.sh
```

## 2. Lancer

```bash
npm start
```

Sortie typique :

```
Serveur:   http://localhost:9326
Admin:     http://<IP>:9326/admin
iPads:     http://<IP>:9326/display/1 ...
```

Port configurable : `PORT=9000 npm start` (défaut `9326`, défini dans `server/config.js`).

## 3. Connecter les iPads

1. PC et iPads sur le **même Wi‑Fi** (évite les réseaux invités isolés).
2. Safari → URL `http://<IP-du-PC>:9326/display/1` (puis 2 et 3).
3. Optionnel plein écran : Partager → **Sur l’écran d’accueil**.
4. Dans `/admin`, les devices doivent passer en **connecté**.

## 4. Premier test

Dans `/admin` :

1. Bouton **Tester la synchronisation** (ou touche `T`)  
   → rouge → vert → bleu → blanc → noir (2 s chacun).
2. Clique une scène de la catégorie **Transitions**.
3. Touche `Espace` → fallback sur tous les écrans.

## 5. Ajouter un média local

```bash
# exemple
cp ma-video.mp4 server/public/assets/videos/
```

Puis crée / édite une scène (fichier JSON ou `/editor`) :

```json
{
  "id": "scene_demo_video",
  "label": "Démo vidéo",
  "category": "Contenu",
  "devices": {
    "1": { "type": "video", "src": "/assets/videos/ma-video.mp4" },
    "2": { "type": "video", "src": "/assets/videos/ma-video.mp4" },
    "3": { "type": "video", "src": "/assets/videos/ma-video.mp4" }
  }
}
```

Recharge l’admin (ou attends `scenes-updated`) et déclenche la scène.  
Pour les scènes avec image/vidéo, utilise **Précharger** avant le go live.

## 6. Image “closed”

Le dépôt fournit `server/public/assets/images/close.jpg`.  
Les scènes `scene_closed` / `scene_closed_overlay` référencent `/assets/images/close.png` : place un `close.png` en local, ou change le `src` vers `close.jpg`.

## Dépannage express

| Problème | Piste |
|----------|--------|
| iPad n’atteint pas le serveur | Même Wi‑Fi, firewall macOS/Windows, bonne IP |
| Device “déconnecté” | Recharge Safari, vérifie `/dashboard` |
| Scène sans image/vidéo | Chemin `/assets/...` incorrect, fichier absent |
| Sync imparfaite | Précharge, Wi‑Fi chargé, test sync d’abord |

Mode debug serveur : `DEBUG=1 npm start`.
