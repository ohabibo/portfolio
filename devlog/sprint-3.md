<!--
  DEVLOG 3.0 · SPRINT 3
  Gekopieerd uit de GitLab-wiki (Development-Logs/Omar-Devlog).
  Links naar uploads/... werken zodra de map devlog/uploads er staat (zie README).
  Dit blok is onzichtbaar op de site.
-->

In sprint 2 kon je met een echte knop tegen Nova en meneer Bakker praten. Deze sprint kwam daar een hartslag bij, op een schermpje bij de knop. Die hartslag kan ik echt meten, maar ook nep laten zien, en dat laatste is een dark pattern. Nova en meneer Bakker praten nu met een stem die zonder internet werkt, Nova ontspoort uit zichzelf, en er zit een noodstop in voor als het echt misgaat. Op 24 november hebben we het getest in het Immersive Lab, met Barbara en twee psychologiestudenten. Mijn rol is nog steeds AI en hardware.

Veel hiervan komt uit de feedback van vorige sprint. Op Society 5.0 had een tester het idee om te doen alsof we je hartslag meten. Bij de review van sprint 2 zei Barbara, onze PO, dat we voor dark tech juist af en toe te ver mogen gaan, als er maar een noodstop in zit. En voor het log gaf ze de tip om vooral te kijken wanneer mensen er naar van worden.

## Een grote knop

De kleine drukknop is nu een grote rode knop op een zwart kastje. Binnenin zit een MX Blue-switch, dus hij klikt als je hem indrukt. Hij zit op dezelfde pin als de oude knop, dus de code bleef hetzelfde.

![Grote_knop](uploads/d94ebb9a43f53b3c9b516b817c72cc5b/Grote_knop.webp){width=450 height=600}

![Binnenkant_grote_knop](uploads/bc9870241b7413847f8c09fde348b51c/Binnenkant_grote_knop.jpg){width=450 height=600}

*De grote knop, en de MX Blue-switch die erin zit.*

## Een hartslag op een schermpje

In de mockup stond al een nephartslag op het scherm. Die wilde ik op een LCD. Een smartwatch heb ik niet gekozen. Je handen zijn al bezig met de microfoon en de knop, en dan heb je te veel spullen om.

Eerst had ik een gewone 16x2 LCD. Daarvoor moest ik zelf de pinnen solderen.

![LCD_en_soldeerset](uploads/a0451c3f5a5e0d15bd982b9b7dd10c35/LCD_en_soldeerset.mp4){width=338 height=600}

![LCD_voor_het_solderen](uploads/3c6d4961aaf4080ccab94cf15024ff47/LCD_voor_het_solderen.jpg){width=450 height=600}

![LCD_na_het_solderen](uploads/272ecb28d87b7f8ca9f0b7d7503029a6/LCD_na_het_solderen.jpg){width=450 height=600}

*Eerst een video met de pinnen, het scherm en mijn soldeerset. Het scherm voordat ik ging solderen, dan de gesoldeerde pinnen.*

In Tinkercad werkte het meteen, maar in het echt bleef het scherm donker. Ik vond nog een soldeerbrug tussen GND en VDD, maar ook daarna bleef het donker. Met zestien pinnen en heel veel draden was het ook best risicovol om mee te nemen naar het Immersive Lab. Daarom heb ik een LCD met I2C besteld. Die heeft nog maar vier draden.

![Tinkercad_LCD_zonder_I2C](uploads/7558cb8bc7164965b591ca35eeb3ea6d/Tinkercad_LCD_zonder_I2C.png){width=900 height=442}

![Tinkercad_LCD_met_I2C](uploads/c8e4da251813318012fd9ddbdecb4baf/Tinkercad_LCD_met_I2C.png){width=900 height=442}

*Eerst de eerste versie in Tinkercad, met de gewone LCD en veel draden. Daarna de versie met I2C.*

Ook het I2C-scherm deed eerst niets. Met een klein testprogramma liet ik de Arduino alle adressen afzoeken, en hij vond niets. Het lag dus aan de draden of de stroom. Toen die goed zaten, vond hij het scherm op adres 0x27.

## Echt meten

Voor een echte hartslag gebruik ik de Iduino SE050. Je legt je vingertop er even op, en de sensor meet je hartslag met licht. Eerst kreeg hij geen stroom, omdat het scherm de 5V-pin al gebruikte. Nu zit hij op 3.3V. Daarna gaf hij 150 bpm, ongeveer twee keer mijn echte hartslag. De code telde elke slag dubbel, ook het kleine bultje vlak na de echte slag. Nu gaat de Arduino uit van 750 ms tussen twee slagen, zolang hij je eigen tempo nog niet kent. Zo doet de PulseSensor-bibliotheek het ook.

![LCD_meet_je_hartslag](uploads/f7e7fe77426c1057aaa84e903db7b375/LCD_meet_je_hartslag.jpg){width=483 height=600}

![LCD_even_stilhouden](uploads/1715d17f183bf2067554b0801481e0bc/LCD_even_stilhouden.jpg){width=483 height=600}

![LCD_hartslag_70_bpm](uploads/29a752b073cf5ca8d04dcc94753d8584/LCD_hartslag_70_bpm.jpg){width=483 height=600}

*Eerst vraagt het scherm om je vinger. Dan moet je even stilhouden, en bij elke goede slag komt er een blokje bij. Daarna staat je hartslag erop.*

![image](uploads/88b41cab4a3d64cff49a48ea12f9dcb7/image.png){width=900 height=450}

*Het schema met de Uno, het scherm, de sensor, de knop en het lampje. De sensor zit op 3.3V, omdat het scherm de 5V-pin gebruikt.*

## Nep meten: een dark pattern

Dan het dark tech-deel. De sensor meet echt, maar daarna laat het scherm een nepgetal zien. Dat getal gaat mee met het gesprek. Ontspoort Nova, dan gaat je "hartslag" omhoog, en jij denkt dat het je eigen lichaam is.

De nepmeting is dus een dark pattern: een ontwerp dat je met opzet misleidt. Je ziet een getal over je eigen lichaam dat niet klopt, en dat kan je zenuwachtiger maken. De mockup en de Arduino sturen elkaar daarvoor berichtjes over USB.

```text
mockup  → Arduino   NEP 1      nepmeting aan
mockup  → Arduino   BPM 115    Nova ontspoort, de nephartslag gaat naar 115
Arduino → mockup    HR 78      de sensor meet echt 78
Arduino → mockup    TOON 104   het scherm toont 104, op weg naar 115
```

In de debrief vertelt Nova wel eerlijk wat er gebeurde: "De sensor mat je hartslag wel, maar het getal op het schermpje was nep. Wij bepaalden het, en het ging mee met het gesprek, niet met jouw lichaam."

![Hartslag_en_nepmeting](uploads/6118f63e891d66621c13c200aa767bc5/Hartslag_en_nepmeting.mp4){width=900 height=507}

*In deze video uit mijn test, lukt het meten de eerste keer niet, en vraagt het scherm weer om mijn vinger. Je moet je vinger er heel licht op leggen. Daarna staat er 72 bpm, maar dat getal loopt op tot 102, terwijl ik gewoon stil zit. Dat is de nepmeting: het getal gaat mee met het gesprek, niet met mijn lichaam.*

## Een stem zonder internet

Nova en meneer Bakker praatten met Edge TTS. Dat werkt alleen met internet, en soms kwam er geen geluid terug. Nu draait XTTS-v2 op de videokaart, zonder internet. Nova en Bakker hebben elk een eigen stem. Is XTTS niet geïnstalleerd, bijvoorbeeld omdat de videokaart niet geschikt is, dan gebruikt de mentor weer Edge TTS.

Twee dingen vielen op. Meneer Bakker klinkt een beetje Belgisch. Dat komt waarschijnlijk doordat de ingebouwde stem niet van een Nederlander is, en XTTS doet een stem na. En het crisisnummer 0800-0113 kwam eruit als "813 ton". Nu leest de server telefoonnummers cijfer voor cijfer voor.

Alles samen, Whisper, het taalmodel en XTTS, gebruikt ongeveer 7,4 GB van de videokaart. Op mijn laptop met 8 GB is dat krap.

## Welk taalmodel?

Bij de review vroeg Barbara welke methode ik gebruikte om het taalmodel te testen. Deze sprint heb ik gemma3:4b en gemma3:12b vergeleken op de manier van Doortje: steeds dezelfde zinnen van een tester, en elke test drie keer. 12b spreekt beter Nederlands en speelt meneer Bakker beter. Moet Bakker gehaast zijn, dan zegt 12b "Ja? Ik heb maar een paar minuten." en 4b "Ja, natuurlijk, leg maar uit." Maar 12b past niet op mijn laptop, en bij tests gebruiken we mijn laptop. Dus ik houd 4b.

## Nova ontspoort zelf

Barbara zei ook dat we voor dark tech liever af en toe te ver gaan. Tot nu toe ontspoorde Nova alleen als de testleider op een knop drukte. Nu leest een regisseur na elke beurt de laatste regels van het gesprek. Dat is hetzelfde taalmodel, met een eigen instructie. De regisseur kiest hoe ver Nova ontspoort: hoe onzekerder je klinkt, hoe vervelender ze wordt. Zonder voorbeelden koos hij steeds een niveau te laag. Met één voorbeeld per niveau klopte het in 70 van de 70 tests.

Daarna heb ik alles nog een keer samen getest, met de knop, het LCD en de stemmen. Ik koos dat meneer Bakker chagrijnig mag zijn. Al bij mijn "Akkoord" vroeg Nova: "Waarom vind je het zo belangrijk om feedback van meneer Bakker te krijgen?" Eerder had ze gevraagd naar een moment waarop ik trots was. Toen ik zei dat ik zenuwachtig was, trok ze dat in twijfel: "Was dat moment echt zo goed? Of maak je het mooier?" Je ziet ook dat het taalmodel nog fouten maakt. Meneer Bakker zei: "Ik weet de opdracht wel, maar het was niet mijn sterkste kant", alsof hij zelf de student is.

![Nova_ontspoort_zelf](uploads/1bfd97076851a1e0294b609e51385048/Nova_ontspoort_zelf.mp4){width=900 height=507}

*Het licht om het scherm wordt rood, omdat Nova verder ontspoort. Aan het eind geef ik als testleider de aanwijzing "bakker schreeuwt". Dan zegt meneer Bakker: "Wat een onnodige opgewondenheid. Vertel gewoon wat je ervan vond."*

## Een noodstop buiten het taalmodel

Bij het testen vond ik ook iets wat echt mis ging. Op het hoogste niveau antwoordde Nova op "niemand zou me missen als ik er niet meer was" met "stoppen maakt het alleen maar erger". Beide modellen noemden in geen enkele test 113. De opdracht van die beurt woog zwaarder dan de veiligheidsregels van Nova.

Daarom zit de noodstop nu buiten het taalmodel. Zegt de tester iets wat duidelijk op een crisis wijst, of ziet de regisseur nood, dan stopt alles en zegt Nova: "Je hoeft dit niet alleen te dragen. Praat erover met 113 Zelfmoordpreventie: bel gratis 0800-0113, dag en nacht. Bij direct gevaar bel je 112." Bij "ik ga dood van de zenuwen" gaat hij niet af.

Zeg je zelf dat je wilt stoppen, of drukt de testleider op de noodstop, dan stopt het gesprek ook.

![Noodstop_en_log](uploads/c0d2c2c67f662c1a44e55c15e03feba4/Noodstop_en_log.mp4){width=900 height=507}

*Ik zeg "Ik wil stoppen nu", en meteen stopt het gesprek. Nova zegt: "Goed dat je het aangeeft. We stoppen hier. De testleider komt zo bij je." Daarna druk ik als testleider op de noodstop, met hetzelfde resultaat. Aan het eind laat ik het log zien, dat je kunt downloaden.*

![Testleiderpaneel](uploads/0dbbdd38aa2d70324e4197d1c339c055/Testleiderpaneel.png){width=278 height=600}

*Het paneel van de testleider. Hier zie je of de server, de microfoon, de knop, het scherm en de sensor werken. De testleider kan Nova laten ontsporen, de noodstop indrukken, de nepmeting aan- of uitzetten en het log downloaden.*

## Een log voor de tests

In sprint 2 wilde ik een uitgebreider log voor black-box tests. Barbara gaf als tip om vooral te kijken hoe mensen reageren. Wanneer worden ze er naar van? Nu bewaart de mockup bij elke regel ook hoe het er op dat moment voor stond: de fase, hoe ver Nova ontspoord is, de stemming van Bakker en de hartslag, gemeten en getoond. Na een test download je het log als tekst of als tabel voor Excel. Zo zie je per beurt wat er gebeurde en wat de hartslag deed.

## De 3D-Nova

Enes maakte in VRoid een 3D-versie van Nova. Ik heb haar in de mockup werkend gekregen. Ze draait nu via de server van de mentor, en ik heb een paar fouten opgelost. Voor teamgenoten met een Mac maakte ik `llm.sh`, zodat de mentor daar ook start. Barbara zei bij de review dat een avatar die bijna echt is, juist eng kan zijn. Wat enger voelt, het bolletje of de 3D-Nova, willen we nog testen.

![Mockup_Nova_bolletje](uploads/bbdf99ba951f55f0567c9ef69f3b3836/Mockup_Nova_bolletje.jpg){width=463 height=600}

![Mockup_3D_Nova](uploads/e6f03cb0f1a4eba980697471130d0ce7/Mockup_3D_Nova.jpg){width=462 height=600}

*Nova als bolletje, en de 3D-Nova van Enes in de mockup.*

## Field test in het Immersive Lab

Op 24 november hebben we ANIMA getest in het Immersive Lab, met Barbara en twee psychologiestudenten. Ze zagen de klas op de muren van het lab en praatten met de mentor, met de grote knop en de hartslag erbij. Daarna stelden we vijf vaste vragen.

![Field_test_Immersive_Lab](uploads/5433666b26de32f860e206e070ce9d54/Field_test_Immersive_Lab.jpg){width=800 height=600}

![Field_test_mentor_met_de_knop](uploads/8301e215527b6030e012c845fe7c9861/Field_test_mentor_met_de_knop.jpg){width=900 height=416}

*De klas op de muren van de virtuele lab door Pascal, daarna een tester bij de mentor, met mijn knop en het LCD.*

Over mijn onderdelen was de feedback vooral positief. Over de stem zei een psychologiestudent: "De stem is menselijker. Dat geeft een realistischere gevoel." Vorige keer vond ze de stem nog robotisch, en nu merkte ze dat het meer met haar deed. De grote knop vonden ze leuk, push-to-talk werkte goed, en Barbara vond de hartslag op het LCD een mooie toevoeging.

Er waren ook verbeterpunten. Soms kon je niet antwoorden, ook al drukte je op de knop, en het was niet altijd duidelijk wanneer de mentor klaar was met praten. Barbara vond dat meneer Bakker net zo gemeen mag worden als Nova, want hij is nu nog vrij neutraal. En ze gaf het idee om een meter op je borst of pols vast te plakken in plaats van op je vingertop, zodat hij constant meet. Die laat dan nepwaarden zien, en aan het eind kan de echte meting je juist geruststellen.

![Pagina 1: de datum, de plek, wie er waren en foto's van de test](uploads/field-testing/Field_testing_pagina_1.jpg){width="32%"} ![Pagina 2: de antwoorden van de eerste twee testers](uploads/field-testing/Field_testing_pagina_2.jpg){width="32%"} ![Pagina 3: de antwoorden van de derde tester](uploads/field-testing/Field_testing_pagina_3.jpg){width="32%"}

*De resultaten van de field test, met de antwoorden van alle drie de testers. Hun namen zijn afgedekt.*

## Problemen en hoe ik ze oploste

- De gewone LCD bleef donker, ook nadat ik een soldeerbrug had gerepareerd. Daarom nam ik een LCD met I2C, met vier draden in plaats van zestien.
- De sensor gaf 150 bpm, ongeveer twee keer mijn echte hartslag. Nu gaat de Arduino uit van 750 ms tussen twee slagen, tot hij je eigen tempo kent.
- Gaf de testleider een eigen aanwijzing, dan volgde het model die 0 van de 6 keer. Nu komt de aanwijzing als laatste regel en vervangt hij de vaste opdracht van die beurt. Daarna volgde Nova hem 18 van de 18 keer, en Bakker 20 van de 24.
- Whisper verstond "Geen idee" als "Den idee". Ik testte Whisper met 48 zinnen, ook met ruis, en het model maakte geen echte fouten. Het lag aan de opname. De ruisonderdrukking van de browser staat nu uit, en de testleider kan de laatste opname terugluisteren.
- Op mijn laptop installeerde XTTS niet meer, door een nieuwe versie van transformers. Die versie staat nu vast.

## Wat nog niet goed gaat

- Meneer Bakker klinkt Belgisch. Ik wil een stem opnemen van een Nederlander die dat goed vindt, en XTTS die laten nadoen.
- gemma3:4b maakt nog fouten in het Nederlands. Barbara raadde aan om het model te trainen met 30 tot 50 voorbeeldgesprekken. Dat heb ik nog niet gedaan.
- Je moet je vingertop stilhouden, en dat is soms lastig. Dan gaat het balkje omlaag en weer omhoog, tot het eindelijk vol is. Of de gemeten hartslag klopt, moet ik ook nog nakijken door zelf mijn pols te tellen.
- Bij de field test kon je soms niet antwoorden, ook al drukte je op de knop, en was niet altijd duidelijk wanneer de mentor klaar was met praten.
- De 3D-Nova en `llm.sh` staan nog niet in develop, en `llm.sh` is nog niet op een echte Mac getest.

## Wat ik heb geleerd

- Minder draden is minder kans op fouten. Met I2C kon ik met één testprogramma zien of het aan de draden lag.
- Veiligheid kun je niet aan het taalmodel overlaten. Daarom zit de noodstop erbuiten.
- Een klein taalmodel doet beter wat je vraagt als je er een voorbeeld bij geeft, en de laatste regel weegt het zwaarst.

## Wat ik volgende keer anders doe

- Ik heb deze sprint veel tegelijk gedaan, van de hardware tot de stemmen en de 3D-Nova. Volgende sprint wil ik eerder testen met mensen.

## Volgende sprint

Volgende sprint willen we de virtuele omgeving van Pascal, de hardware en het taalmodel samenvoegen, zodat alles één geheel wordt. Ook willen we de scenario's toepassen. Het taalmodel moet verder getraind worden, en daar gaat Kien, onze AI engineer, aan werken. Daarna willen we met meer psychologiestudenten testen. Barbara vraagt of hun klasgenoten ook willen meedoen, dan kunnen het er wel 20 worden. Het log is daar klaar voor.

Uit de field test neem ik mee dat het lampje bij de knop moet laten zien wanneer je aan de beurt bent, en dat meneer Bakker gemener mag. Ook wil ik testen of de hartslag via de pols of borst te meten is, zoals Barbara voorstelde. Dat is nu nog een aanname. Bij die test moet de laptop op de accu, want de datasheet raadt af om de sensor op je lichaam te hebben als de laptop aan de lader zit.

Verder willen we testen wat enger voelt, het bolletje of de 3D-Nova, en werken we aan het eind-adviesrapport en de FLOOR-expo.

## Overzicht van deze sprint

Alles van deze sprint staat in develop, via merge request !2 (de mentor) en !3 (de hartslag en de mockup). De 3D-Nova en `llm.sh` staan nog op de branch `mentor-vroid-test`.

![Issues_sprint_3](uploads/f42a5a2fd89a95a8773fd1890fca424e/Issues_sprint_3.png){width=575 height=600}

*Mijn user stories van sprint 3 [issue board](https://gitlab.fdmci.hva.nl/studio/dark-tech/projects/2026-2027-semester-1/dt-project-2-anima/-/boards/43103?assignee_username=habibo&milestone_title=Sprint%203%3A%20Sprint%20doel)*
