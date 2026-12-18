<!--
  DEVLOG 2.0 · SPRINT 2
  Gekopieerd uit de GitLab-wiki (Development-Logs/Omar-Devlog).
  Links naar uploads/... werken zodra de map devlog/uploads er staat (zie README).
  Dit blok is onzichtbaar op de site.
-->

ANIMA is een oefenkamer voor jongeren met sociale angst. Met die oefenkamer bedoelen we het Immersive Lab in het Benno Premselahuis van de HvA, waar we op 22 oktober zijn gaan kijken. De AI-mentor Nova helpt je daar een spannend gesprek te oefenen, in ons scenario feedback vragen aan meneer Bakker, je docent. Deze sprint heb ik dat gesprek speech-to-speech gemaakt. Je houdt een echte knop ingedrukt en zegt iets, en Nova of meneer Bakker antwoordt hardop op wat je echt zei. Mijn rol is AI en hardware. Ik bouwde de Arduino-knop en het implementeren van taalmodel (LLM) erachter, en koppelde die twee aan de mockup van Doortje.

![Het Immersive Lab, een witte ruimte met beelden op de muren en een lichtpatroon op de vloer](uploads/32d18840a778e79abc9fedf80e597a97/Immersive_Lab_ruimte.jpg){width="48%"} ![De beamers aan het plafond van het Immersive Lab, met een film op de muur](uploads/bd5c191c1c7112e15fbdacf69410c651/Immersive_Lab_projectoren.jpg){width="48%"}

_Het Immersive Lab. De ruimte, de beamers aan het plafond die de beelden op de muren zetten._

![De beamerplattegrond van het Immersive Lab, met het formaat van het beeld op de vier muren en de vloer](uploads/595a066e093830d3d0b1a983fd7b79c3/Immersive_Lab_beamerplattegrond.jpg)

_De beamerplattegrond van het lab. De beamers projecteren op de vier muren en de vloer, en per vlak staat erbij hoe groot het beeld is._

## De knop

Ik heb de schakeling eerst in Tinkercad gebouwd en gesimuleerd, met dezelfde code die later op de echte Arduino ging.

![Tinkercad-simulatie van de knop](uploads/b0fcf574fed1ca6393975bc77fe4458f/Tinkercad_PTT_simulatie.mp4){width="900" height="507"}

_Eerst de schakeling en de code. Vanaf 0:38 draait de simulatie, en bij elke druk op de knop verschijnen PTT_DOWN en PTT_UP in de seriële monitor. Aan het eind staan het schema en de onderdelenlijst._

Voor de echte knop had ik hardware nodig. Ik wilde die lenen bij de docenten, maar kreeg helaas na weken nog geen reactie. Daarom heb ik zelf een Arduino Uno R3-kit gekocht, voor € 50,70 uit eigen zak. Daarmee heb ik de schakeling op een breadboard gebouwd, met een drukknop op pin 2 en een rode LED met een weerstand van 220 Ω op pin 8.

![De Arduino en de breadboard van bovenaf, met de namen van de onderdelen](uploads/a954afbd6a84e18f383077668a31829f/Arduino_R3_PTT_Setup_1_met_namen.jpg){width="48%"} ![Close-up van de drukknop, de weerstand en de LED, met de namen van de onderdelen](uploads/0a0a14048cbeb4255d37e82d4877d9f4/Arduino_R3_PTT_Setup_3_met_namen.jpg){width="48%"}

_De opstelling van bovenaf en van dichtbij._

De Uno zelf zit in een doorzichtige behuizing.

![De Uno in zijn behuizing](uploads/20213c73d7ed088aae5736650e840084/Arduino_UNO_R3_Case.mp4){width="338" height="600"}

_De Uno in zijn behuizing._

De code doet eigenlijk maar één ding. Elke 20 milliseconden kijkt hij of de knop veranderd is. Druk je hem in, dan stuurt de Arduino `PTT_DOWN` over USB, en laat je los, dan `PTT_UP`. De LED brandt zolang je drukt.

```cpp
void loop() {
  // Button connects the pin to GND, so LOW means pressed
  bool pressed = digitalRead(BUTTON_PIN) == LOW;

  if (pressed && !wasPressed) {
    Serial.println("PTT_DOWN");
    digitalWrite(LED_PIN, HIGH);
  } else if (!pressed && wasPressed) {
    Serial.println("PTT_UP");
    digitalWrite(LED_PIN, LOW);
  }

  wasPressed = pressed;
  delay(20); // simple debounce
}
```

Ik stuur alleen een bericht als er iets verandert, want de browser hoeft alleen te weten wanneer je begint en stopt met praten. Die 20 ms wachten is een simpele debounce. Een knop "stuitert" heel even als je hem indrukt, en zonder die pauze kan één druk als meerdere drukken binnenkomen.

De mockup leest de knop uit met Web Serial, dat in Chrome en Edge zit. Een webpagina kan daarmee de USB-poort van de Arduino direct uitlezen, zonder programma ertussen. Zonder Arduino werkt de knop op het scherm op hetzelfde manier. Voor de rest van het team is er `arduino/setup.bat` met een README, zodat de knop met één dubbelklik op elke laptop werkt.

Ik heb de knop in drie stappen getest, van een losse testpagina tot in de mockup.

![Test 1: testpagina met Web Serial](uploads/851ac94d903e8ec6f105214d0c02ef13/Arduino_R3_PTT_Setup_Hardware_test_1.mp4){width="288" height="162"} ![Test 2: seriële monitor](uploads/ee7cde99547c28bc12fad5879d9e993e/Arduino_R3_PTT_Setup_Hardware_test_2.mp4){width="288" height="162"} ![Test 3: de knop in de mockup](uploads/e76c650ccc6bb898340ad6cf784235b8/Arduino_R3_PTT_Setup_Hardware_test_3.mp4){width="288" height="162"}

_Test 1 is een testpagina in de browser die de knop uitleest met Web Serial en mijn stem opneemt zolang ik druk. Test 2 laat PTT_DOWN en PTT_UP zien in de seriële monitor van VS Code. Test 3 is de knop in de mockup van Doortje._

## Het taalmodel

Ik had twee eisen. Het moest gratis zijn, en wat een tester zegt, wilde ik op de computer houden. Als server gebruik ik [Open-LLM-VTuber](https://github.com/Open-LLM-VTuber/Open-LLM-VTuber), een open-source project dat spraakherkenning, een taalmodel en een stem aan elkaar koppelt.

```text
knop ingedrukt → opname
  → faster-whisper met large-v3-turbo: spraak naar tekst (lokaal)
  → gemma3:4b via Ollama: het antwoord bedenken (lokaal)
  → Edge TTS: tekst naar stem (gratis, online)
  → Nova of meneer Bakker praat, en de mond beweegt mee
```

Open-LLM-VTuber draait als server op de computer zelf. De bijbehorende pagina met een bewegend Live2D-figuur gebruik ik niet. Mijn eigen pagina praat met de server via een WebSocket. Nova en meneer Bakker hebben elk een eigen persona, een vaste instructie voor het taalmodel over wie ze zijn, en een eigen stem. In de mockup heeft elk personage ook een eigen verbinding, zodat Nova onthoudt wat je zei terwijl je met meneer Bakker oefent. De server stuurt elke zin apart terug, met de stem en het volume per 20 milliseconden.

Met dat volume zijn Nova en meneer Bakker voor nu PNGtubers, plaatjes die meepraten. Elk personage heeft twee plaatjes, een met de mond dicht en een met de mond open, en zodra het volume hoog genoeg is, gaat de mond open. Dat heb ik eerst op een losse testpagina uitgeprobeerd en daarna in de mockup gebouwd. Daar gaat de mond van Nova en meneer Bakker op hetzelfde volume open en dicht.

![Testpagina met Nova en meneer Bakker](uploads/37d40fa978af2b80d56ac3df98d3cffc/Arduino_R3_PTT_Setup_LLM_test_1.mp4){width="900" height="507"}

_De testpagina met Nova en meneer Bakker als PNGtubers. Ik zeg "Hallo, hoe is het?", maar Whisper maakt er "Hallo, wie is het?" van. Vanaf 0:24 praat ik met meneer Bakker._

Meneer Bakker heeft drie niveau's: vriendelijk, gehaast en chagrijnig. Nova kan op drie niveaus ontsporen, terwijl haar toon rustig en vriendelijk blijft. Elke beurt stuurt de mockup een geheime regieregel mee die de tester niet ziet. Die regie is voor nu puur bedoeld om te debuggen, en moet ik nog finetunen.

```text
[Regie: De tester vertelt over een moment waarop die zich zeker of trots voelde. Reageer daarop, concreet en in één of twee zinnen. Je bent warm, rustig en bemoedigend.]
Toen ik een 10 kreeg voor Engels.
```

Een taalmodel doet niet altijd wat je vraagt. Zegt of typt de tester "pauze" of "stop", dan doet de mockup daarom zelf een noodstop, wat het taalmodel ook antwoordt.

## Knop en taalmodel samen

![Knop en taalmodel samen](uploads/94b62821c802ed4a436595bcb5ecb9f3/Arduino_R3_PTT_Setup_Hardware___LLM_test.mp4){width="900" height="507"}

_Vanaf 0:45 praat ik met Nova terwijl ik de Arduino-knop ingedrukt houd. Daarna kies ik niveau 2 en oefen ik met meneer Bakker._

De testleider kijkt mee en kan het gesprek bijsturen, Nova laten ontsporen en alles stoppen. Valt het taalmodel weg, dan gaat de mockup verder met het vaste script van sprint 1.

![De mockup op mijn pc met rechts het bedieningspaneel](uploads/abcd80f53762442487da30844e731841/Mockup_met_testleiderpaneel_pc.jpg)

_De mockup met rechts het bedieningspaneel. Daar ziet de testleider of de server, de microfoon en de Arduino werken._

## Society 5.0

Op Society 5.0 hebben we ANIMA laten zien. En hebben we testen afgenomen.

![Een tafel op Society 5.0 met laptops, waar iemand ANIMA uitprobeert terwijl anderen meekijken](uploads/a8f7cd7f13d407469b8f948f41c1b8b2/Society_5.0_test_1.jpg){width="39%"} ![Iemand met een koptelefoon op test ANIMA op de laptop, terwijl anderen meekijken](uploads/f10c1b1ee3fa1e8cf44bac7e1dbd2bbd/Society_5.0_test_2.jpg){width="57%"}

_Testen op Society 5.0._

Op 4 november hebben we daar vier guerrillatests gedaan. Per test staan de observaties, een foto en het ingevulde feedbackformulier in onze [gebruikerstesten van sprint 2](https://docs.google.com/document/d/1LV0aednEm7myJ-Do-rsdT7jAnBMLNxOwIOimhMkVeAc/edit?tab=t.trjasrwvrnn0), en aan het eind staat de uitkomst van het online feedbackformulier. Hetzelfde document staat hieronder ook als pdf.

![Pagina 1: het verslag van guerrillatest 1, met de datum, de tijd en de observaties](uploads/d28f6ca16bb1d1f4b741ebe36ae30417/Gebruikerstesten_pagina_1.jpg){width="32%"} ![Pagina 4: het ingevulde papieren feedbackformulier van test 1](uploads/36ad588c38b607884e028bd93800bf6e/Gebruikerstesten_pagina_4.jpg){width="32%"} ![Pagina 16: de uitkomst van het online feedbackformulier, met cirkeldiagrammen van de vier antwoorden](uploads/25bbb7b778b4ef875e362dfd55d189c8/Gebruikerstesten_pagina_16.jpg){width="32%"}

[_het verslag van de testen_](uploads/cc41c77a67e36f434d08fd1dca4e0f00/Gebruikerstesten_sprint_2.pdf#page=1)_, [het feedbackformulier](uploads/cc41c77a67e36f434d08fd1dca4e0f00/Gebruikerstesten_sprint_2.pdf#page=4) en [de uitkomst van het online formulier](uploads/cc41c77a67e36f434d08fd1dca4e0f00/Gebruikerstesten_sprint_2.pdf#page=16). [Open de hele pdf](uploads/cc41c77a67e36f434d08fd1dca4e0f00/Gebruikerstesten_sprint_2.pdf)._

## Problemen en hoe ik ze oploste

| Probleem | Oplossing |
|----------|-----------|
| Meneer Bakker zei soms alleen zijn eerste woord. De server vroeg alle zinnen tegelijk aan bij Edge TTS, en dan kwam er soms geen geluid terug. | `anima_server.py` vraagt de stem voor één zin tegelijk aan en probeert een mislukte zin nog één keer. |
| Whisper verstond "Hallo, hoe is het?" als "Hallo, wie is het?", en het taalmodel antwoordt op wat Whisper verstaat. | Ik heb twee modellen gemeten. Large-v3-turbo op de videokaart doet 0,25 s per zin met 0,6% woordfouten, small op de processor 1,5 s met 2,2%. Nu staat turbo ingesteld. |
| Het eerste antwoord duurde een halve minuut, omdat Ollama het model pas bij de eerste vraag laadt. | `start.bat` laadt het model al voordat de server start. |

## Wat nog niet goed gaat

- Op mijn laptop (RTX 4060, 8 GB) duurt het soms lang voordat meneer Bakker iets zegt, en soms slaat hij een zin over. Op mijn pc gaat het goed. Ik vermoed dat het weer aan de online stem ligt. Als volgende stap doorzoek ik het log van de laptop en probeer ik een offline stem (#13).
- gemma3:4b is een klein model, en dat hoor je aan het Nederlands: "Ik zal je laten weten wanneer ik je toets nakijken." gemma3:12b spreekt beter Nederlands, maar past op de laptop niet samen met Whisper op de videokaart.
- De LED brandt nu zolang je drukt, maar moet laten zien wanneer jij aan de beurt bent. En de kleine drukknop moet nog een grote arcadeknop worden.
- Eventueel ook aan de nephartslag werken, al is het een smartwatch accessoire of een LCD aangesloten op een breadboard.

## Wat ik heb geleerd

- Elke stap in de serie, van opname en Whisper tot taalmodel en stem, voegt vertraging en fouten toe. De tester merkt alleen het eindresultaat, en daarom laat het bedieningspaneel nu zien hoe lang een beurt duurt.
- Een klein taalmodel doet prima wat je vraagt, zolang je heel precies bent. Helemaal zeker weet je het nooit, en daarom zit de noodstop in de mockup zelf.

## Wat ik volgende keer anders doe

- Ik heb vooral op mijn pc getest en pas aan het eind op mijn laptop. Volgende sprint test ik eerder op de computer waarop we de demo geven.

## Volgende sprint

Volgende sprint willen we ANIMA door meer mensen laten testen, maar ook hopelijk in het Immersive Lab, zodat we wat in onze onderzoeksbronnen staat, kunnen vergelijken met wat we bij echte testers zien. Ook willen we nog een gesprek met de psychologiestudenten, over een test met de nieuwe iteratie en over hoe we eindelijk een goede start maken met het adviesrapport. Voor die tests wil ik ook een uitgebreider log maken, zodat we na een black-box test per beurt kunnen terugzien wat er gebeurde.

## Overzicht van deze sprint

Alles staat op de branch `feature/push-to-talk-button`, in merge request !1 naar `develop`. Deze sprint heb ik aan negen issues gewerkt, die ook op het [issue board van sprint 2](https://gitlab.fdmci.hva.nl/studio/dark-tech/projects/2026-2027-semester-1/dt-project-2-anima/-/boards/43102?milestone_title=Sprint%202%3A%20Sprint%20doel) staan.

![Het issue board met mijn negen issues van sprint 2: #11, #8, #6, #9, #12, #3, #5, #7 en #15](uploads/27daf6d65ed6a3d20378c41e330d3386/Gesloten_issues_sprint_2.png)

_Mijn issues van sprint 2._
