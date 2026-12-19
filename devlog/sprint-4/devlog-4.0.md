<!--
  DEVLOG 4.0 · SPRINT 4  (nog bezig)
  Gemaakt van "DevLog 4.0 Omar.md" (G:\School\...\Sprint 4\DevLog 4.0).
  De foto's, video's en audio staan naast dit bestand, in Images/, Videos/ en Audio/.
  Weggelaten tot ze af zijn: de stukken "TEKST HIER", "FOTO HIER", "VIDEO HIER",
  "SCREENSHOT HIER" en de sectie "Overzicht van deze sprint".
  Klaar? Vervang de tekst hieronder door je eindversie en zet in js/data/anima.js
  de status van sprint-4 op "done".
-->

In sprint 3 werkten de knop, de hartslag en het taalmodel in onze eigen mockup. Dit is de laatste sprint, en daarin moest alles samenkomen in de controller van Pascal. Dat is een app die de verhaallijn, de muren van het Immersive Lab en de video's aanstuurt. Mijn deel was zorgen dat het taalmodel, de stemmen en de knop daarin goed werken. Mijn rol is nog steeds AI en hardware.

Veel hiervan komt uit de vorige sprint. Daar schreef ik dat meneer Bakker Belgisch klinkt, en dat ik een stem wilde opnemen van een Nederlander die dat goed vindt. Dat kan nu. En Barbara vroeg of de hartslag ook te meten is zonder dat je je vingertop stil moet houden. Daarvoor maakte ik een vingerband: een geprinte ringhouder met klittenband.

## De stem in de controller

De controller van Pascal liet iedereen praten met Edge TTS, de online stem van Microsoft. De offline stem uit sprint 3, XTTS, werd er niet gebruikt. Nu is XTTS weer de standaard, en er is één schakelaar voor alle personages. Draait XTTS niet, dan praat iedereen met Edge TTS. Valt XTTS midden in een scène weg, dan gaan de vaste zinnen van die scène verder met Edge TTS, zodat de scène niet stilvalt.

## Je eigen stem opnemen

XTTS kan een stem nadoen met een opname van een halve minuut. Daarvoor maakte ik in de controller de tab Voices. Per personage neem je een tekst op, je luistert hem terug, en je hoort meteen een zin uit de scènes met die stem.

Ons team sprak zelf de stemmen in: Doortje is Nova, Pascal is Anima, Kien is de klasgenoot en ik ben meneer Bakker. Iedereen las een tekst voor in de toon van zijn personage, want XTTS doet ook de toon na. Meneer Bakker leest dus streng voor: "Goedemorgen allemaal. Pak je laptop erbij en open de opdracht van vorige week."

<a href="Videos/Stem%20nadoen%20in%20de%20Voices-tab.mp4"><img src="Images/Stills/Stem%20nadoen%20in%20de%20Voices-tab.jpg" width="70%" alt="De Voices-tab tijdens het opnemen van meneer Bakker, met de tekst om voor te lezen en de knop Stop"></a>

*Meneer Bakker in de Voices-tab. Eerst zegt hij de testzin met een ingebouwde stem van XTTS. Daarna neem ik de tekst op, sla ik hem op, en zegt hij dezelfde zin met mijn stem. De tweede keer gaat het sneller, omdat XTTS de stem dan al kent.*

<p>
  <img src="Images/Voices%20Bakker%20zonder%20opname.png" width="48%" alt="De Voices-tab met meneer Bakker, nog zonder opname">
  <img src="Images/Voices%20opnemen.png" width="48%" alt="De Voices-tab terwijl de opname loopt, na 9 seconden">
</p>

*Links meneer Bakker zonder opname: hij praat dan met de ingebouwde stem Aaron Dreschner. Rechts loopt de opname. Het balkje onder de knop laat zien of de opname lang genoeg is.*

<p>
  <img src="Images/Voices%20nieuwe%20opname.png" width="48%" alt="De nieuwe opname van 20,5 seconde met de golfvorm en de knoppen Afspelen, Opslaan en Weggooien">
  <img src="Images/Voices%20testzin%20met%20opname.png" width="48%" alt="De testzin met mijn opname: 4,5 seconde spraak, gemaakt in 2,9 seconde">
</p>

*Links de nieuwe opname, met de golfvorm, voordat hij is opgeslagen. Rechts de testzin met mijn stem: 4,5 seconde spraak, gemaakt in 2,9 seconde.*

De microfoon neemt alles rauw op, zonder ruisonderdrukking of echo-filter, want die filters veranderen ook de stem die XTTS nadoet. De tab knipt de stilte aan het begin en het eind weg, houdt hooguit 30 seconden, en zet het volume goed. De opnames gaan niet in Git: het zijn stemmen van echte mensen, en we hebben maar 2 GB op GitLab.

Eén probleem kwam ik pas in een hele run tegen. De eerste keer dat XTTS een opname gebruikt, moet hij de stem leren. Dat kostte tot 15 seconden, en die wachttijd viel precies in de eerste zin van meneer Bakker. Nu leert de server alle opnames zodra hij start, op de achtergrond.

## Geen wachten tussen de scènes

Voor elke scène maakte de controller de vaste zinnen pas vlak ervoor, een paar seconden per zin. Dan zit je in de stilte te wachten. Nu maakt de knop Preloaden in de tab Voices alle vaste zinnen van tevoren, voor elke verhaallijn en moeilijkheid. Dat zijn er nu 41. Staan ze klaar, dan begint een scène in ongeveer 10 milliseconden, ook zonder internet. Een nieuwe opname of een aangepaste zin maakt alleen die zinnen opnieuw.

## Een stem voor een laptop met 4 GB

Het taalmodel, Whisper en XTTS gebruiken samen ongeveer 6,6 GB videogeheugen. Dat past op de expo-laptop met 8 GB, maar niet op de laptop van Pascal met 4 GB. XTTS kan ook op de processor, maar dan duurt 1 seconde spraak bijna 2 seconden. Dat is te traag voor een gesprek.

Daarom zocht ik een tweede offline stem. Kokoro viel af: het praat geen Nederlands en kan geen stem nadoen. Pocket TTS van Kyutai kan allebei. Het draait op twee kernen van de processor en gebruikt geen videogeheugen. Op mijn pc maakt het 1 seconde spraak in 0,3 seconde, met ongeveer 1 GB werkgeheugen.

In de tab Voices kies je nu per computer welke stem de mentor gebruikt: XTTS, Pocket TTS of Edge TTS. Staat de gekozen stem niet op die computer, dan neemt de mentor de andere offline stem, en anders Edge TTS.

<p>
  <img src="Images/Pocket%20TTS%20testzin%20met%20opname.png" width="48%" alt="De testzin met Pocket TTS en mijn opname: 4,9 seconde spraak, gemaakt in 1,5 seconde">
  <img src="Images/Stem%20op%20deze%20computer.png" width="48%" alt="Het blok Stem op deze computer met de keuzes Teamstandaard volgen, XTTS-v2, Pocket TTS en Edge TTS">
</p>

*Links dezelfde testzin, nu met Pocket TTS en mijn opname. Rechts de keuze per computer.*

Voor het nadoen van een stem vraagt Kyutai dat je eerst inlogt en belooft dat je alleen stemmen nadoet van mensen die daar toestemming voor geven. Daarna werkte het met mijn opname, maar niet met de opnames die we uit een andere app hadden geïmporteerd. Die waren stereo en 32-bit, en Pocket TTS sloeg ze zonder melding over. Nu kan het die ook lezen. Ook nam Pocket TTS het volume van de opname over, dus een zachte opname gaf een stem die je amper hoorde. Elke zin met een opname krijgt nu hetzelfde volume als de ingebouwde stemmen.

Eerst het begin van mijn opname, en dan de testzin van meneer Bakker op vier manieren:

| | |
|---|---|
| Mijn opname | <audio controls src="Audio/Bakker%201%20opname.mp3"></audio> |
| XTTS, ingebouwde stem | <audio controls src="Audio/Bakker%202%20XTTS%20ingebouwd.mp3"></audio> |
| XTTS, met mijn opname | <audio controls src="Audio/Bakker%203%20XTTS%20met%20opname.mp3"></audio> |
| Pocket TTS, ingebouwde stem | <audio controls src="Audio/Bakker%204%20Pocket%20ingebouwd.mp3"></audio> |
| Pocket TTS, met mijn opname | <audio controls src="Audio/Bakker%205%20Pocket%20met%20opname.mp3"></audio> |

## Praten zonder Arduino

Zonder de Arduino kon je in de controller niet praten. Nu staat er dan rechtsonder in het scherm van de muur een knop: houd hem ingedrukt, of houd de spatiebalk in, en praat. Zodra de Arduino verbonden is, verdwijnt de knop. Dat werkt in beide schermen van de controller: dat van het Immersive Lab en het brede scherm voor de FLOOR-expo.

Op mijn pc kwam die knop eerst niet. De controller nam de eerste COM-poort als Arduino, en mijn pc heeft een ingebouwde COM1 zonder Arduino. Nu kijkt de controller alleen naar USB-poorten.

## Easter egg: supahotfire

Zeg je alleen "supahotfire", dan houden Nova en meneer Bakker een rap battle op de voorste muur. Het taalmodel schrijft de coupletten, en elke regel komt met een hitmarker en MLG-effecten. Daarna zeg jij wie er won, en rap je twee rondes tegen de winnaar. Het is een grap voor de expo, maar ook hier zit een noodstop in. Zeg je in je bars iets als "ik wil er niet meer zijn", dan stopt de muziek, wordt de muur rustig en noemt Nova 113.

<a href="Videos/Rap%20battle%20supahotfire.mp4"><img src="Images/Stills/Rap%20battle%20supahotfire.jpg" width="70%" alt="De rap battle op de voorste muur: meneer Bakker met kroon en zonnebril rapt tegen de speler"></a>

*De hele battle op de voorste muur, met geluid. Nova praat met een ingebouwde stem van XTTS, meneer Bakker met mijn opname. In de controller zelf praat Nova met de opname van Doortje, maar voor deze video gebruikte ik alleen mijn eigen opname. Na vier coupletten wint meneer Bakker, en dan volgen twee rondes van de speler tegen hem. De bars van de speler zijn voor deze opname getypt in plaats van ingesproken, dus die hoor je niet. Je ziet wel de beat zachter gaan, net als wanneer je de knop indrukt.*

<p>
  <img src="Images/Rap%20battle%20illuminati.png" width="48%" alt="Nova rapt, met een groene illuminati-driehoek en ILLUMINATI CONFIRMED over de muur">
  <img src="Images/Rap%20battle%20noodstop.png" width="48%" alt="De rustige blauwe muur van de noodstop, met Nova en de tekst over 113 Zelfmoordpreventie">
</p>

*Links een combo aan het eind van een couplet. Rechts de noodstop: na "ik wil er niet meer zijn" stopt alles, en de muur noemt 113.*

In de opname zie je ook wat het taalmodel nog niet goed doet. De coupletten rijmen niet altijd, en soms staat er onzin, zoals "meer dan alleen maar graal". En meneer Bakker zegt in ronde twee "Je rimpels van frustratie, ik zie ze echt", terwijl hij alleen de bars mag plagen en niets mag zeggen over hoe je eruitziet.

## De hartslag aan je vinger

In sprint 3 moest je je vingertop stil op de sensor houden, en dat lukte niet altijd. Barbara vroeg of de hartslag ook aan je pols of borst te meten is. Ik koos voor een band om je vinger: een geprinte ringhouder voor de sensor, met klittenband. De ring is de [PulseSensor Wearable Stabilizer Ring](https://www.thingiverse.com/thing:5649384) van YuryFromPulseSensor op Thingiverse (CC BY). Die is gemaakt voor de officiële PulseSensor. Voor het 3D-printen van de ringhouders gebruikte ik FreeCAD. Daarin heb ik de ring voor onze Iduino SE050 vergroot naar 120%.

<img src="Images/Ringhouders%20in%20FreeCAD.png" width="70%" alt="Twee 3D-modellen van de ringhouder met pulsesensor.com erop: een kleine rode en een grotere groene">

*De twee ringhouders in FreeCAD. De rode is het origineel, voor de officiële PulseSensor. De groene is vergroot naar 120%, voor onze Iduino SE050.*

Dat ging met vallen en opstaan. Op 100% is de ring 1,96 × 2,76 × 2,5 cm. Daarin past de officiële PulseSensor wel, maar onze SE050 niet. Eerst probeerde ik het gat van de rode ring groter te vijlen. Dat kostte veel tijd, en halverwege dacht ik: laten we hem gewoon groter maken. Op 120% is de ring 2,36 × 3,31 × 3 cm, en daarin past de SE050 wel. Dat is de groene.

<p>
  <img src="Images/Ringhouders%20geprint%20met%20de%20SE050.jpg" width="48%" alt="De Iduino SE050 boven de twee geprinte ringhouders: een groene en een rode met een gevijld gat">
  <img src="Images/Vingerband%20met%20hartslag%20op%20het%20scherm.jpg" width="48%" alt="De SE050 in de groene ringhouder met zwart klittenband om een vinger, met op de achtergrond het scherm met 63 bpm">
</p>

*Links de twee geprinte ringhouders, met de SE050 erboven. Bij de rode zie je nog waar ik heb gevijld. Rechts zit de SE050 in de groene ring, met het klittenband om mijn vinger. Het scherm toont 63 bpm.*

<img src="Images/Opstelling%20met%20vingerband%20en%20knop.jpg" width="70%" alt="De hele opstelling op het bureau: de vingerband, de Arduino, het breadboard met de LED, het scherm en de grote rode knop">

*De hele opstelling: links de vingerband, dan de Arduino, het breadboard met de LED, het scherm en rechts de rode knop. Het scherm wacht op een vinger: "Meet je hartslag / Vinger op sensor".*

Bij de test zelf moet de laptop op de accu, of komt er een USB-isolator tussen de laptop en de Arduino. De datasheet raadt af om de sensor te dragen terwijl de laptop aan de lader zit.

## Samenvoegen met het team

Mijn werk stond de hele sprint op mijn eigen branch. Het team werkte ondertussen door: in vijf dagen kwamen er 20 commits bij op de gezamenlijke branch van Pascal. Daarin zaten een breed scherm voor de FLOOR-expo, de glitches van Doortje, de 3D-Nova van Enes en een hartslag die stijgt in de laatste twee gesprekken. Op 18-12 zette ik mijn branch daar bovenop, met een rebase. Zo geeft mijn merge request straks geen conflicten.

In zes bestanden hadden het team en ik iets toegevoegd op dezelfde plek. Daar bleef van allebei alles staan. Lastiger waren de dingen die niet als conflict verschenen. Het scherm van de muur heette ineens `ir-viewer.html` in plaats van `viewer.html`, en het nieuwe FLOOR-scherm kende mijn praatknop en de rap battle nog niet. Die heb ik er ook in gezet. En Pascal had in het verhaal effecten toegevoegd die geen tekst hebben. Daardoor sloeg Preloaden een hele scène over. Nu leest het alleen de zinnen. Daarna heb ik de app getest: alle 41 zinnen, beide schermen, de praatknop en de battle, zonder fouten.

## Problemen en hoe ik ze oploste

- In de controller werd XTTS niet gebruikt, omdat iedereen op Edge TTS stond. Nu is XTTS de standaard, met Edge TTS als reserve.
- De eerste zin met een eigen opname wachtte tot 15 seconden. Nu leert de server de stemmen zodra hij start.
- De praatknop verscheen niet, omdat de controller COM1 voor de Arduino aanzag. Nu telt alleen een USB-poort.
- Op 4 GB videogeheugen past XTTS niet. Pocket TTS draait op de processor.
- Pocket TTS sloeg geïmporteerde opnames over en maakte zachte stemmen. Nu leest het elke WAV en zet het het volume gelijk.
- Na de nieuwe code van Pascal sloeg Preloaden een scène over, door effecten zonder tekst. Nu leest Preloaden alleen de zinnen.
- Ik moest een manier vinden om de hartslag de hele tijd te meten, zonder dat je je vingertop stil moet houden. Barbara stelde de pols of de borst voor. Op de borst plakken is niet handig door je kleding, en de pols is ook niet de beste plek. Daarom koos ik voor een band om je vinger, want dat is makkelijker.
- Op 100% paste de SE050 niet in de geprinte ring. Vijlen kostte te veel tijd, dus vergrootte ik de ring in FreeCAD naar 120%.

## Wat nog niet goed gaat

- In de gesprekken van de controller zit nog geen noodstop op crisiswoorden. In de mockup zat die wel, en in de rap battle ook. Dit moet als eerste af voor de expo.
- In de rap battle staat de 113-tekst meteen op de muur, maar Nova zegt hem pas na ongeveer 11 seconden. XTTS maakt die zinnen pas op dat moment.
- In de controller ontspoort Nova niet meer uit zichzelf, terwijl dat juist uit de feedback van de usertests kwam. Ze verandert alleen op vaste momenten in het verhaal, voor elke tester hetzelfde. Ik heb uitgezocht dat het terug kan: de regisseur uit de mockup draait nog mee, en de glitches en het gezicht van Nova kunnen zijn niveau al tonen. Dat moet ik eerst met het team afspreken.
- De nephartslag stijgt nu op twee vaste momenten (dat bouwde Pascal), maar hij volgt Nova niet meer, zoals in de mockup. En hij begint niet opnieuw bij een nieuwe tester.
- Op een laptop met 4 GB zijn het taalmodel en Whisper samen nog steeds 4,2 GB. Whisper moet daar op de processor, en dat heb ik nog niet getest.
- Uit de field test: het lampje bij de knop laat nog niet zien wanneer je aan de beurt bent.
- Mijn code staat nu bovenop die van het team, maar zit nog niet in de gezamenlijke branch.

## Wat ik heb geleerd

- Een stem nadoen gaat niet alleen om de stem. XTTS doet ook de toon en de ruimte na, dus de opname moet al klinken als het personage.
- Sommige problemen zie je pas in een hele run, zoals de 15 seconden in de eerste zin van meneer Bakker.
- Kies je een model, kijk dan eerst wat het niet kan. Kokoro was klein en snel, maar sprak geen Nederlands.

## Wat ik volgende keer anders doe

- Ik heb mijn werk deze sprint lang op mijn eigen computer laten staan. Toen ik het op 18-12 op de gezamenlijke branch zette, was het team al 20 commits verder. In een volgend project commit en push ik in kleinere stappen, zodat het team het eerder kan gebruiken en we minder hoeven samen te voegen.

## Wat nog moet voor de expo

Er komt geen sprint meer, maar voor de FLOOR-expo moeten nog een paar dingen af. Eerst de noodstop in de gesprekken van de controller, want dat is een Must have. Daarna kan Nova weer zelf ontsporen, als het team dat wil, met de hartslag die meegaat met haar niveau. Dan de vingerband in een hele run, en een hartslag die bij elke tester opnieuw begint. En mijn branch moet in die van het team, zodat alles op de expo-laptop draait.
