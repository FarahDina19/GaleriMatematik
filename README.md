# Galeri Matematik Interaktif

Modul pembelajaran matematik interaktif untuk pelajar diploma TVET (DUM10092 · DUM30172), Institut Kemahiran MARA Lumut.

**Laman:** https://farahdina19.github.io/GaleriMatematik/

Setiap kad membuka aplikasi topik di repo GitHub masing-masing. Pendekatan: CVA (Konkrit → Visual → Abstrak), aras mengikut modul, input formula, jalan kerja penuh.

## Kemas kini galeri

Reka bentuk asal berada dalam `src/` (fail editor Design). Selepas mengubah `src/Main.dc.html` atau `src/Model3D.dc.html`, bina semula `index.html`:

```bash
cd src
npm i preact esbuild
npx esbuild runtime.js --bundle --minify --format=iife --outfile=runtime.min.js
python3 assemble.py && mv index.html ../index.html
```

Dibangunkan oleh Pn. Farah Ardina.
