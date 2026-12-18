# Portfolio Omar Habib (HTML, CSS en JavaScript)

Dit is je portfolio uit Lovable, omgezet naar gewone HTML, CSS en JavaScript.
Je hebt geen build-stap en geen npm nodig: zet de map op GitHub en het werkt.
Het ontwerp is hetzelfde gebleven, en er is een ANIMA-pagina bij gekomen met je devlog per sprint.

## Wat zit erin

```
index.html            Home (met blok "Now building: ANIMA")
projects.html         Alle projecten
anima.html            ANIMA + devlog per sprint
cv.html               CV
contact.html          Contact
404.html              Pagina voor kapotte links (GitHub Pages gebruikt die vanzelf)

css/style.css         Alle styling
js/site.js            Menu, footer en animaties (op elke pagina)
js/smoke.js           De smoke-visual (JavaScript-versie van SmokeVisualCoding)
js/project-card.js    Projectkaart met carrousel
js/data/projects.js   ← alle projecten: hier pas je projecten aan
js/data/anima.js      ← ANIMA-info en de lijst met sprints
js/pages/*.js         Script per pagina
js/vendor/            Markdown-lezer voor de devlogs (marked, MIT-licentie)

devlog/sprint-1.md … sprint-3.md   ← de tekst van je devlogs (uit de GitLab-wiki)
devlog/sprint-4/      ← Devlog 4.0 met eigen foto's, video's en audio
devlog/uploads/       ← foto's en video's van devlog 1.0 – 3.0 (zie stap 2)
images/               ← je afbeeldingen, cv en video's (zie stap 1)
cv-source/            ← de bron van je cv-PDF (zie "CV aanpassen")
```

## 1. Afbeeldingen

De afbeeldingen, je cv en de DizzyBlocks-video staan al in `images/` (overgenomen uit `public/images`
van je Lovable-repo). Ze zijn omgezet naar **WebP** en maximaal 1400 px breed: samen 1 MB in plaats van 15 MB.
Een nieuwe afbeelding toevoegen? Zet hem in `images/` en verwijs ernaar in `js/data/projects.js`.
Maak hem eerst klein met bijvoorbeeld squoosh.app (WebP, kwaliteit ±80, max 1400 px breed).

Zolang een afbeelding ontbreekt, toont de site een nette placeholder in plaats van een kapot plaatje.

## 2. ANIMA-devlog: foto's en video's

Devlog 1.0 t/m 3.0 staan in `devlog/sprint-1.md` t/m `sprint-3.md`, zoals in de wiki. De foto's en
video's staan in `devlog/uploads/<code>/<naam>`, met dezelfde namen als in de wiki, zodat alle links
werken. Ze komen uit je mappen DevLog 1.0 t/m 3.0 (voor sprint 2 de kleine versies uit "Wiki upload klein").

Omdat de site openbaar is en de wiki niet, is er bij een paar bestanden iets anders gedaan:

- **Society 5.0 test 1 en 2**: de gezichten van de testers en bezoekers zijn vervaagd.
- **Gebruikerstesten pagina 1**: de naam van de tester is afgedekt.
- **Gebruikerstesten sprint 2.pdf** en **Field testing 102.pdf** staan niet online: daar staan namen
  en reacties van testers in. Van de field test staan wel de drie pagina's als foto in Devlog 3.0
  (`devlog/uploads/field-testing/`), met de namen van de testers afgedekt.
- **De video van Devlog 1.0** is verkleind naar 720p (11 MB).

Let op: GitHub weigert bestanden groter dan 100 MB. Is een video groter, verklein hem dan eerst.

**Devlog 4.0** staat in de map `devlog/sprint-4/`: de tekst in `devlog-4.0.md` (gemaakt van je
`DevLog 4.0 Omar.md`) met de foto's, video's en audio ernaast in `Images/`, `Videos/` en `Audio/`.
De stukken "TEKST HIER", "FOTO HIER" en "SCREENSHOT HIER" en de sectie "Overzicht van deze sprint"
zijn weggelaten tot ze af zijn. Klaar met de sprint? Zet je eindversie in `devlog-4.0.md` (de links
naar `Images/…` werken gewoon) en zet in `js/data/anima.js` de `status` van `sprint-4` op `"done"`.

GitLab-extra's zoals `{width="48%"}` achter een afbeelding, video's als `![...](video.mp4)`
en `:slight_smile:` werken gewoon op de site.

Waarom ook op je portfolio: de GitLab-wiki is alleen zichtbaar met een HvA-account.
Op je portfolio kan iedereen hem lezen, ook stagebedrijven.

## 3. Lokaal bekijken

De devlog laadt `.md`-bestanden. Browsers blokkeren dat als je het HTML-bestand direct opent,
dus bekijk de site via een lokale server:

- **VS Code:** installeer de extensie *Live Server*, klik rechts op `index.html` en kies *Open with Live Server*.
- **Terminal:** ga naar deze map, typ `python -m http.server` en open `http://localhost:8000`.

## 4. Online zetten met GitHub Pages

De site staat in de repo `ohabibo/portfolio`, op de branch **main**.
De oude Lovable-code staat nog op de branch `deploy`.

De repo is openbaar en GitHub Pages staat aan (*Settings → Pages*: branch **main**, map **/ (root)**).
De site staat op **https://ohabibo.github.io/portfolio/**.

Tip: zet **main** als standaardbranch (*Settings → General → Default branch*).
Dan zie je op GitHub meteen de nieuwe code.

**Later iets aanpassen**

```bash
git clone https://github.com/ohabibo/portfolio.git
cd portfolio
git checkout main
# ... bestanden aanpassen ...
git add .
git commit -m "Wat je hebt aangepast"
git push
```

Na elke push werkt GitHub Pages de site vanzelf bij.

**De devlog-bijlagen toevoegen** (zie stap 2), in Windows PowerShell vanuit de map `portfolio`:

```powershell
git clone https://gitlab.fdmci.hva.nl/studio/dark-tech/projects/2026-2027-semester-1/dt-project-2-anima.wiki.git ..\anima-wiki
Copy-Item -Recurse ..\anima-wiki\uploads devlog\uploads
git add devlog/uploads
git commit -m "Devlog-bijlagen uit de wiki"
git push
```

## 5. Lovable-site offline halen

Doe dit pas als je GitHub Pages-site online staat, dan zit er geen gat tussen.
Download eerst de twee Flush the AI-video's: die staan alleen op de server van Lovable.

1. Open je project **Your Polished Portfolio** in Lovable.
2. Klik op **Publish**, open het **⋮**-menu rechtsboven in dat venster en kies **Unpublish**.
   Of ga naar *Project settings → Publishing → Unpublish project*.

Het project blijft gewoon in Lovable staan; alleen de live site gaat offline.
Vergeet niet de oude lovable.app-link op je cv, LinkedIn en itch.io te vervangen door je nieuwe link.

## Snelheid

De site is gebouwd om op elk apparaat soepel te blijven:

- De smoke-visual tekent in een **Web Worker** (OffscreenCanvas), dus scrollen en klikken hoeven
  nooit op de animatie te wachten. Op een computer tekent hij tot 60 beelden per seconde, op een
  telefoon 30, altijd met gelijke tussenpozen (ook op 120 en 144 Hz-schermen). Tijdens het scrollen
  staat hij even stil, en buiten beeld of in een andere tab ook. Op tragere apparaten tekent hij
  minder linten en minder pixels; op een heel traag apparaat blijft er één stilstaand beeld staan.
- Geen dure effecten: geen live blur achter het menu of de lightbox en geen filmkorrel over de pagina.
  Het menu schuift bij het scrollen met een transform, zodat de pagina niet opnieuw opgebouwd hoeft te worden.
- In de carrousels laadt alleen de foto die je ziet; de volgende laadt pas als je over de kaart gaat of verder klikt.
  Video's laden pas als ze bijna in beeld zijn. De skills-ticker staat stil als hij niet in beeld is.

Gemeten in Chrome (zonder grafische kaart, dus alles op de processor) op de homepage, op een groot scherm:
stilstaan kost 30% minder rekenwerk en scrollen 34% minder, en er zijn geen haperende beelden (boven 50 ms)
meer bij het scrollen.

## CV aanpassen

De PDF `images/Omar-Habib-CV.pdf` komt uit `cv-source/cv.html`: één A4 in een rustige, klassieke
stijl (Lato, donkerblauw, met je foto). Zo maak je een nieuwe:

1. Start een lokale server in deze map (zie stap 3) en open `http://localhost:8000/cv-source/cv.html` in Chrome.
2. Pas de tekst aan in `cv-source/cv.html` en ververs de pagina.
3. Druk op Ctrl+P → *Opslaan als PDF*, papier **A4**, marges **Geen**, en zet **Achtergrondafbeeldingen** aan.
4. Sla hem op als `images/Omar-Habib-CV.pdf` en push. De knoppen op de site wijzen al naar die naam.

Past het niet meer op één pagina? Haal dan tekst weg in plaats van de letters kleiner te maken.
Je foto staat alleen in de cv, niet op de site.

## Projecten aanpassen

Alles staat in `js/data/projects.js`. Elk project is één blok. Wil je een project toevoegen?
Kopieer een blok, pas het aan en zet het op de plek waar het op de site moet komen.

## Wat er is veranderd ten opzichte van Lovable

- Zelfde kleuren, nu zonder React, Tailwind en Supabase.
- De rookgolf bovenaan is nu jouw **SmokeVisualCoding**-visual (C# + SkiaSharp), omgezet naar
  JavaScript in `js/smoke.js`: 180 dunne linten met additieve blending, nu bewegend, in de kleuren
  van de site, en ze buigen een beetje mee met je muis. Ook achter de ANIMA-titelkaart.
- Nieuwe game-UI-details, geïnspireerd op sterke game-dev-portfolio's: HUD-hoekjes, een skills-ticker,
  achievements, een bento-blok "About", cursor-glow, een lightbox voor foto's en per project je rol.
- Nieuw: ANIMA-pagina met devlog 1.0 t/m 4.0, een "Now working on"-blok op Home en een ANIMA-projectkaart.
- Projecten staan nu op volgorde van nieuw naar oud, zoals in je laatste Lovable-versie.
- Simpelere teksten op alle pagina's.
- Er staan geen foto's van jou meer op de site (alleen nog in je cv). De preview bij een gedeelde link
  is nu `images/og-image.jpg`: je naam op de smoke-visual.
- Je staat erop als software engineer en creative technologist.
- "Second-year" is "Third-year" geworden (About en CV). Arduino staat erbij bij je skills.
- Nieuwe cv (`images/Omar-Habib-CV.pdf`): algemeen zoals je vorige, in een klassieke stijl. De cv-pagina is daaraan gelijkgetrokken.
- Leestekens gerepareerd: in Lovable stond op veel plekken " , " waar eerst een streepje stond
  (bijv. "Omar Habib , Game Developer"). Dat is nu gewone interpunctie.
- `FlushTheAI1.jpg` en `ProjectAM5.mp4` worden niet gebruikt.
