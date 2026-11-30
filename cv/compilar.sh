#!/usr/bin/env bash
# Compila los CV y los copia a public/cv con el nombre que espera App.tsx (handleDownloadCV).
# Uso: bash cv/compilar.sh   (necesita tectonic)
set -euo pipefail
cd "$(dirname "$0")"
salida=$(mktemp -d)
declare -A nombre=([es]=Espanol [en]=English [de]=Aleman [fr]=Frances [hi]=Hindu [it]=Italiano [pt]=Portugues)
for idioma in "${!nombre[@]}"; do
  tectonic -o "$salida" "$idioma.tex" 2>/dev/null
  paginas=$(pdfinfo "$salida/$idioma.pdf" | awk '/^Pages:/{print $2}')
  [ "$paginas" = 1 ] || echo "⚠️  $idioma.tex ocupa $paginas páginas"
  cp "$salida/$idioma.pdf" "../public/cv/CV_${nombre[$idioma]}.pdf"
  echo "✅ public/cv/CV_${nombre[$idioma]}.pdf"
done
