# DEM Signature — Identica e cliccabile

Questa versione conserva il design approvato ma rende cliccabili i cinque elementi della riga contatti.

## Link attivi
- sito → https://www.dem.it/
- LinkedIn → https://www.linkedin.com/company/dem-supermercati/
- posizione → Google Maps, Via Trento 50, 00198 Roma RM
- telefono → 06 1234567
- email → amministrazione@dem.it

## Come funziona tecnicamente

Per non cambiare il design, la firma viene suddivisa in immagini adiacenti:
- parte superiore animata (`top-logo-shine.gif`)
- riga contatti suddivisa in sei pezzi
- parte inferiore statica

Ogni pezzo della riga contatti è avvolto in un normale tag `<a>` HTML. Visivamente i pezzi si ricompongono nella stessa immagine.

Dimensione firma: 980 × 326px.

## GitHub Pages
1. crea un repository
2. carica tutti i file nella root
3. Settings → Pages
4. Deploy from a branch
5. main → /(root)
6. apri la pagina pubblicata
7. clicca `Copia firma animata + link`

## Outlook
Nuovo Outlook / Outlook Web:
Impostazioni → Account → Firme → Nuova firma → Incolla.

Outlook classico:
File → Opzioni → Posta → Firme → Nuova → Incolla.

Se un ambiente aziendale non anima la GIF, usa il pulsante fallback statico.
