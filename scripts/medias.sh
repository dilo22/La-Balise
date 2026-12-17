#!/usr/bin/env bash
# Fabrique les images dérivées des vidéos et du logo officiel. Les vidéos ne sont jamais modifiées.
# À lancer depuis la racine du dépôt, après l'ajout ou le remplacement d'une vidéo :
#   bash scripts/medias.sh                     (images des vidéos seulement)
#   bash scripts/medias.sh chemin/du/logo.png  (refait aussi le logo et les icônes)
# Il faut ffmpeg. Les fichiers produits sont versionnés : le site n'a pas besoin de ffmpeg.
#
# - assets/videos/<id>.jpg       : image affichée avant de lancer la vidéo (son écran titre)
# - assets/captures/<id>-<n>.jpg : l'écran du téléphone montré à l'étape n de la vidéo.
#   L'instant est lu dans les sous-titres : 3 secondes après la phrase « Étape n. ».
# - assets/icons/*               : logo et icônes, à partir du fichier officiel
set -euo pipefail
mkdir -p assets/captures

for video in assets/videos/*.mp4; do
  id=$(basename "$video" .mp4)
  ffmpeg -v error -y -ss 3 -i "$video" -frames:v 1 -vf scale=640:-2 -q:v 6 "assets/videos/$id.jpg"
  n=0
  # Chaque ligne « 00:00:09.280 --> ... » suivie d'une ligne « Étape n. » donne l'instant de l'étape.
  for debut in $(grep -B1 -E '^(É|E)tape [0-9]+\.' "assets/subtitles/$id.vtt" | grep -- '-->' | cut -c1-12); do
    n=$((n + 1))
    t=$(echo "$debut" | awk -F: '{ print $1 * 3600 + $2 * 60 + $3 + 3 }')
    # Le téléphone occupe la partie droite de l'image : on garde cette zone, lisible sur un petit écran.
    ffmpeg -v error -y -ss "$t" -i "$video" -frames:v 1 \
      -vf "crop=iw*0.53:ih:iw*0.43:0,scale=400:-2" -q:v 7 "assets/captures/$id-$n.jpg"
  done
  echo "$id : $n captures"
done

if [ -n "${1:-}" ]; then
  logo="$1"
  ffmpeg -v error -y -i "$logo" -vf scale=96:96:flags=lanczos assets/icons/logo-96.png
  # Icônes d'application : le logo sur fond blanc, avec une marge pour les écrans qui arrondissent les coins.
  for taille in 180 192 512; do
    interieur=$((taille * 3 / 4))
    ffmpeg -v error -y -i "$logo" -vf "scale=$interieur:$interieur:flags=lanczos,pad=$taille:$taille:(ow-iw)/2:(oh-ih)/2:white,format=rgb24" \
      "assets/icons/balise-$taille.png"
  done
  echo "Icônes refaites à partir de $logo"
fi
