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
js/project-card.js    Projectkaart met carrousel
js/data/projects.js   ← alle projecten: hier pas je projecten aan
js/data/anima.js      ← ANIMA-info en de lijst met sprints
js/pages/*.js         Script per pagina
js/vendor/            Markdown-lezer voor de devlogs (marked, MIT-licentie)

devlog/sprint-1.md … sprint-4.md   ← de tekst van je devlogs (uit de GitLab-wiki)
devlog/uploads/       ← foto's en video's van de devlog (uit de wiki-repo, zie stap 2)
images/               ← je afbeeldingen, cv's en video's uit Lovable (zie stap 1)
```

## 1. Afbeeldingen

De afbeeldingen, je cv en de DizzyBlocks-video staan al in `images/` (overgenomen uit `public/images`
van je Lovable-repo). Een nieuwe afbeelding toevoegen? Zet hem in `images/` en verwijs ernaar in
`js/data/projects.js`.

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

**Devlog 4.0 toevoegen:** schrijf hem in de wiki onder `# Sprint 4`, plak de tekst onder het
commentaarblok in `devlog/sprint-4.md` en kopieer de map `uploads` opnieuw.
In dat commentaarblok staat ook een opzet met de plannen uit sprint 3.
Klaar met de sprint? Zet in `js/data/anima.js` de `status` van `sprint-4` op `"done"`
en vul een korte `topic` in.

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

1. Ga naar github.com/ohabibo/portfolio → **Settings → Pages**.
2. Kies bij *Source* **Deploy from a branch**, branch **main** en map **/ (root)**. Klik op **Save**.
3. Na ongeveer een minuut staat je site op **https://ohabibo.github.io/portfolio/**.

De repo is privé. GitHub Pages werkt bij een privé-repo alleen met GitHub Pro
(gratis via het GitHub Student Developer Pack). Zegt de Pages-pagina dat je moet upgraden,
maak de repo dan openbaar via *Settings → General → Danger Zone → Change visibility*.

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

## Projecten aanpassen

Alles staat in `js/data/projects.js`. Elk project is één blok. Wil je een project toevoegen?
Kopieer een blok, pas het aan en zet het op de plek waar het op de site moet komen.

## Wat er is veranderd ten opzichte van Lovable

- Zelfde kleuren en rookgolf, nu zonder React, Tailwind en Supabase.
- Nieuwe game-UI-details, geïnspireerd op sterke game-dev-portfolio's: HUD-hoekjes, een skills-ticker,
  achievements, een bento-blok "About", cursor-glow, een lightbox voor foto's en per project je rol.
- Nieuw: ANIMA-pagina met devlog 1.0 t/m 4.0, een "Now working on"-blok op Home en een ANIMA-projectkaart.
- Projecten staan nu op volgorde van nieuw naar oud, zoals in je laatste Lovable-versie.
- Simpelere teksten op alle pagina's.
- De foto met de bucket hat (`Omar1.jpg`) is weg. De foto van onderaan (`Omar3.jpg`) staat nu bovenaan.
- "Second-year" is "Third-year" geworden (About en CV). Arduino staat erbij bij je skills.
- Leestekens gerepareerd: in Lovable stond op veel plekken " , " waar eerst een streepje stond
  (bijv. "Omar Habib , Game Developer"). Dat is nu gewone interpunctie.
- `Omar1.jpg`, `Omar2.jpg`, `FlushTheAI1.jpg` en `ProjectAM5.mp4` worden niet gebruikt.
