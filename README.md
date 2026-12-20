# Per Claudia · Destinazione Islanda

Landing page regalo: mappa Italia → Islanda con aereo animato, video ricordi (Remotion), busta con lettera di Andrea e carta d'imbarco finale.

## Pubblicare su GitHub Pages
1. Crea un repository nuovo su GitHub (es. `per-claudia`).
2. Carica TUTTO il contenuto di questa cartella (index.html, assets/, .nojekyll) nella radice del repo.
3. Vai su **Settings → Pages**, alla voce *Source* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`, Salva.
4. Dopo 1-2 minuti il sito è online su `https://<tuo-utente>.github.io/per-claudia/`.

## Modificare i testi
Tutti i testi sono in `index.html`: la lettera è dentro `<article class="letter">`, il biglietto dentro `<div class="ticket">`.

## Video ricordi
`assets/ricordi.mp4` è generato con Remotion dalla cartella `remotion-src/` (`npx remotion render src/index.ts Memories ricordi.mp4`).
