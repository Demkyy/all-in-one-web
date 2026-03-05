# Render free setup

## Co je uz nastavene
- Hlavna stranka je `index.html`.
- `tatino.html`, `tutu.html` a `tutututut.html` presmeruju na root.
- `render.yaml` pripravi Render Static Site.
- Formular ide cez FormSubmit, takze nepotrebuje PHP backend.
- `robots.txt` a `sitemap.xml` su pripravene pre indexaciu.

## Co nahras do GitHubu
Nahraj cely obsah priecinka `c:\Users\Demkyy\Desktop\tutut`, nie iba `render.yaml`.

## Deploy na Render
1. Vytvor GitHub repo a pushni do neho cely projekt.
2. V Render klikni `New` -> `Blueprint`.
3. Vyber repo. Render nacita `render.yaml` automaticky.
4. Dokonci deploy.

## Po prvom deployi
1. Zisti finalnu URL, napriklad `https://nazov.onrender.com`.
2. V [robots.txt](c:\Users\Demkyy\Desktop\tutut\robots.txt) nahraď `YOUR-SITE.onrender.com`.
3. V [sitemap.xml](c:\Users\Demkyy\Desktop\tutut\sitemap.xml) nahraď `YOUR-SITE.onrender.com`.
4. Commitni zmenu a pushni ju, nech Render spravi novy deploy.

## Formular
- Formular odosiela dopyty na `allinone@allinone.sk`.
- Pri prvom testovacom odoslani FormSubmit posle na tento email aktivacny link.
- Kym sa ten link nepotvrdi, dalsie odosielanie nebude bezat naplno.
- Ak chces posielat dopyty na iny email, zmen ho v [index.html](c:\Users\Demkyy\Desktop\tutut\index.html).

## Google indexacia
1. Pridaj web do Google Search Console.
2. Over vlastnictvo.
3. Odošli sitemap `https://tvoja-adresa.onrender.com/sitemap.xml`.
4. Pre homepage pouzi `URL Inspection` -> `Request indexing`.
