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
devlog/uploads/       ← foto's en video's van de devlog (uit de wiki-repo, zie stap 2)
images/               ← je afbeeldingen, cv en video's (zie stap 1)
cv-source/            ← de bron van je cv-PDF (zie "CV aanpassen")
```

## 1. Afbeeldingen

De afbeeldingen, je cv en de DizzyBlocks-video staan al in `images/` (overgenomen uit `public/images`
van je Lovable-repo). Ze zijn omgezet naar **WebP** en maximaal 1400 px breed: samen 1 MB in plaats van 15 MB.
Een nieuwe afbeelding toevoegen? Zet hem in `images/` en verwijs ernaar in `js/data/projects.js`.
Maak hem eerst klein met bijvoorbeeld squoosh.app (WebP, kwaliteit ±80, max 1400 px breed).

Zolang een afbeelding ontbreekt, toont de site een nette placeholder in plaats van een kapot plaatje.

## 2. ANIMA-devlog: foto's en video's ophalen

Devlog 1.0 t/m 3.0 staan al in `devlog/sprint-1.md` t/m `sprint-3.md`, precies zoals in de wiki.
Alleen de bijlagen (foto's, video's en pdf's) ontbreken nog. GitLab bewaart die in de wiki-repo,
in de map `uploads`. Haal ze zo op:

```bash
git clone https://gitlab.fdmci.hva.nl/studio/dark-tech/projects/2026-2027-semester-1/dt-project-2-anima.wiki.git
```

(Of kopieer de clone-link via de knop **Clone repository** op de wiki-pagina.)

Kopieer daarna de map `uploads` uit die wiki-repo naar de map `devlog` van deze site,
zodat je `devlog/uploads/…` krijgt. Klaar: alle links in de devlog werken dan vanzelf,
ook de foto's op de ANIMA-projectkaart. Zolang de map ontbreekt, staat er een melding op de plek van elke foto.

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
  nooit op de animatie te wachten. Hij tekent op maximaal 30 beelden per seconde en op beperkte resolutie,
  meet zichzelf en tekent minder linten op tragere apparaten. Op een heel traag apparaat blijft er één stilstaand beeld staan.
  Buiten beeld of in een andere tab staat hij stil.
- In de carrousels laadt alleen de foto die je ziet; de volgende laadt pas als je over de kaart gaat of verder klikt.
  Video's laden pas als ze bijna in beeld zijn.
- Dure effecten (blur achter het menu, filmkorrel) staan alleen aan op computers met een muis.

Gemeten in Chrome op een gesimuleerde trage telefoon (4× langzamere processor): scrollen op de homepage
ging van gemiddeld 55 ms per beeld naar 17 ms (60 beelden per seconde), en de homepage laadt 0,6 MB in plaats van 25 MB.

## CV aanpassen

De PDF `images/Omar-Habib-CV.pdf` komt uit `cv-source/cv.html` (één A4, dezelfde kleuren en lettertypes als de site).
Zo maak je een nieuwe:

1. Start een lokale server in deze map (zie stap 3) en open `http://localhost:8000/cv-source/cv.html` in Chrome.
2. Pas de tekst aan in `cv-source/cv.html` en ververs de pagina.
3. Druk op Ctrl+P → *Opslaan als PDF*, papier **A4**, marges **Geen**, en zet **Achtergrondafbeeldingen** aan.
4. Sla hem op als `images/Omar-Habib-CV.pdf` en push. De knoppen op de site wijzen al naar die naam.

Past het niet meer op één pagina? Haal dan tekst weg in plaats van de letters kleiner te maken.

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
- De foto met de bucket hat (`Omar1.jpg`) is weg. De foto van onderaan (`Omar3.jpg`) staat nu bovenaan.
- "Second-year" is "Third-year" geworden (About en CV). Arduino staat erbij bij je skills.
- Nieuwe cv (`images/Omar-Habib-CV.pdf`) in de stijl van de site, met je projecten erop. De cv-pagina is daaraan gelijkgetrokken.
- Leestekens gerepareerd: in Lovable stond op veel plekken " , " waar eerst een streepje stond
  (bijv. "Omar Habib , Game Developer"). Dat is nu gewone interpunctie.
- `Omar1.jpg`, `Omar2.jpg`, `FlushTheAI1.jpg` en `ProjectAM5.mp4` worden niet gebruikt.
