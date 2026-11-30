#!/usr/bin/env bash
# Compila los CV.
#   bash cv/compilar.sh             → versión pública, sin teléfono, en public/cv/ con los nombres de handleDownloadCV.
#   CV_TELEFONO="+51 9xx xxx xxx" bash cv/compilar.sh --privado DIR
#                                   → versión con teléfono en DIR (fuera del repo: el número no se sube a git).
set -euo pipefail
cd "$(dirname "$0")"
declare -A nombre=([es]=Espanol [en]=English [de]=Aleman [fr]=Frances [hi]=Hindu [it]=Italiano [pt]=Portugues)
salida=$(mktemp -d); destino=../public/cv
cp ./*.tex "$salida/"
if [ "${1:-}" = --privado ]; then
  destino=${2:?falta el directorio de salida}; mkdir -p "$destino"
  : "${CV_TELEFONO:?falta CV_TELEFONO}"
  wa=$(tr -dc 0-9 <<<"$CV_TELEFONO")
  for idioma in "${!nombre[@]}"; do
    { printf '\\def\\telefono{\\faPhone\\ \\href{https://wa.me/%s}{%s} \\quad}\n' "$wa" "$CV_TELEFONO"; cat "$idioma.tex"; } > "$salida/$idioma.tex"
  done
fi
for idioma in "${!nombre[@]}"; do
  tectonic -o "$salida" "$salida/$idioma.tex" 2>/dev/null
  paginas=$(pdfinfo "$salida/$idioma.pdf" | awk '/^Pages:/{print $2}')
  [ "$paginas" = 1 ] || echo "⚠️  $idioma.tex ocupa $paginas páginas"
  cp "$salida/$idioma.pdf" "$destino/CV_${nombre[$idioma]}.pdf"
  echo "✅ $destino/CV_${nombre[$idioma]}.pdf"
done
rm -r "$salida"
