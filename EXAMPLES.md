# Exemples

## Déclencher les scènes de test

```bash
BASE=http://localhost:9326

curl -X POST $BASE/api/scene/test_sync_red
curl -X POST $BASE/api/scene/test_sync_green
curl -X POST $BASE/api/scene/test_sync_blue
curl -X POST $BASE/api/scene/test_sync_white
curl -X POST $BASE/api/scene/scene_black_screen
```

Équivalent UI : bouton **Tester la synchronisation** dans `/admin`.

## Couleur sur un seul iPad

```bash
curl -X POST http://localhost:9326/api/content \
  -H 'Content-Type: application/json' \
  -d '{
    "deviceIds": 2,
    "content": { "type": "color", "value": "#ff00aa" }
  }'
```

## Texte sur les trois écrans

```bash
curl -X POST http://localhost:9326/api/content \
  -H 'Content-Type: application/json' \
  -d '{
    "deviceIds": [1, 2, 3],
    "content": { "type": "text", "value": "ENTRACTE" }
  }'
```

## Scène JSON complète (couleur)

`server/scenes/scene_blue.json` :

```json
{
  "id": "scene_blue",
  "label": "Bleue",
  "category": "Transitions",
  "description": "Bleu",
  "devices": {
    "1": { "type": "color", "value": "#0000FF" },
    "2": { "type": "color", "value": "#0000FF" },
    "3": { "type": "color", "value": "#0000FF" }
  }
}
```

## Scène image (avec close)

Le dépôt contient `close.jpg`. Exemple de scène :

```json
{
  "id": "scene_closed_jpg",
  "label": "Closed (jpg)",
  "category": "Début/Fin",
  "description": "Utilise close.jpg versionné",
  "devices": {
    "1": { "type": "image", "src": "/assets/images/close.jpg" },
    "2": { "type": "image", "src": "/assets/images/close.jpg" },
    "3": { "type": "image", "src": "/assets/images/close.jpg" }
  }
}
```

Création via API :

```bash
curl -X POST http://localhost:9326/api/scenes \
  -H 'Content-Type: application/json' \
  -d @- <<'EOF'
{
  "id": "scene_closed_jpg",
  "label": "Closed (jpg)",
  "category": "Début/Fin",
  "description": "Utilise close.jpg versionné",
  "devices": {
    "1": { "type": "image", "src": "/assets/images/close.jpg" },
    "2": { "type": "image", "src": "/assets/images/close.jpg" },
    "3": { "type": "image", "src": "/assets/images/close.jpg" }
  }
}
EOF
```

## Scène vidéo (média local)

1. Place le fichier : `server/public/assets/videos/demo.mp4`
2. Scène :

```json
{
  "id": "scene_demo_video",
  "label": "Démo vidéo",
  "category": "Contenu",
  "devices": {
    "1": { "type": "video", "src": "/assets/videos/demo.mp4" },
    "2": { "type": "video", "src": "/assets/videos/demo.mp4" },
    "3": { "type": "video", "src": "/assets/videos/demo.mp4" }
  }
}
```

3. Preload puis trigger :

```bash
curl -X POST http://localhost:9326/api/scene/scene_demo_video/preload
# … attendre le téléchargement sur les iPads …
curl -X POST http://localhost:9326/api/scene/scene_demo_video
```

## Overlay “closed”

```bash
# Descendre le volet (séquentiel)
curl -X POST http://localhost:9326/api/scene/scene_closed_overlay

# Remonter en changeant de scène
curl -X POST http://localhost:9326/api/scene/scene_black_screen
```

## Fallback

```bash
# Un device
curl -X POST http://localhost:9326/api/content/1/fallback

# Tous
curl -X POST http://localhost:9326/api/all/fallback
```

## Vérifier l’état

```bash
curl -s http://localhost:9326/api/devices
curl -s http://localhost:9326/api/status
curl -s http://localhost:9326/api/scenes | python3 -m json.tool
```
