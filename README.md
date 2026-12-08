# Pregătire ANRE

Aplicație statică (HTML/CSS/JS, fără build) pentru pregătirea examenului de electrician autorizat ANRE.
Progresul se salvează doar în browser (localStorage). Funcționează offline (PWA).

- `questions.js`: banca de întrebări (momentan doar câteva întrebări de test).
- `sw.js`: cache offline. Dacă adaugi un fișier nou, trece-l în `ASSETS`.

Rulare locală: `python3 -m http.server`
