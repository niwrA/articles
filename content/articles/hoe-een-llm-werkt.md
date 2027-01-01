---
title: Hoe werkt een LLM?
description: "Van getraind brein tot samenwerkende AI-agents: hoe taalmodellen leren en redeneren, en wat zintuigen, geheugen, gereedschappen en regie toevoegen."
date: '2026-12-31'
tags:
- AI
- Cognitiewetenschap
- Technologie
translationKey: how-large-language-models-work
articleRelations:
  - type: complements
    article: beyond-guardrails
  - type: complements
    article: ai-can-win-while-the-ai-bubble-bursts
  - type: complements
    article: who-owns-ai-knowledge-layer
  - type: complements
    article: beyond-pattern-recognition
  - type: complements
    article: theory-of-consciousness
featuredImage: /images/artikelen/llm/digital-brain.webp
featuredImageAlt: Glazen LLM en harness met verbindingen voor invoer en geheugen, gevolgd door validatie, autorisatie, executor en externe gereedschappen met terugkoppeling.
featuredImageFocalPoint: 50% 50%
summary: "Stel je een buitengewoon goed opgeleid brein voor. Het kan een vraag begrijpen, verbanden leggen, redeneren en een antwoord formuleren. Toch kan het niet uit zichzelf zien wat er om hem heen gebeurt, iets vasthouden of een handeling uitvoeren. Dat is een nuttige manier om te begrijpen wat een los taalmodel is. De digitale assistent die wij gebruiken ontstaat pas wanneer we dat brein digitale zintuigen, extern geheugen, gereedschappen en regie geven."
summaryVisual: llm-system-map
summarySections:
  - heading: "1. Het brein krijgt een opleiding"
    paragraphs:
      - "Een groot taalmodel (Large Language Model, of LLM) is geen verzameling kant-en-klare antwoorden, maar een neuraal rekenmodel. Het bestaat uit een zeer groot aantal instelbare getallen, de gewichten. Samen bepalen die getallen wat het model doet met de informatie die het krijgt."
      - "Tijdens de opleiding leest het model enorme hoeveelheden voorbeelden van tekst en leert het onder meer welk stukje tekst waarschijnlijk volgt. Als de voorspelling niet goed is, worden de gewichten een beetje aangepast. Na heel veel van zulke stappen heeft het model niet alleen taalpatronen geleerd, maar ook kennis, relaties en manieren om informatie te combineren. Aanvullende training met voorbeelden en feedback helpt het om vragen te beantwoorden, instructies te volgen en problemen op te lossen."
  - heading: "2. Hoe het brein een vraag verwerkt"
    paragraphs:
      - "Wanneer je een vraag stelt, wordt de tekst opgesplitst in kleine eenheden (tokens) en omgezet in getallen. Die getallen gaan door vele opeenvolgende lagen van het neurale netwerk. In iedere laag kan het model informatie uit verschillende delen van de tekst combineren. Zo kan het bijvoorbeeld bij het woord ‘bank’ rekening houden met de rest van de zin: gaat het over geld of over een plek om te zitten?"
      - "Een transformer, de architectuur waarop veel LLM's zijn gebaseerd, doet dat met twee belangrijke soorten berekeningen. De eerste haalt relevante informatie uit de context op (attention). De tweede verwerkt en combineert de gevonden informatie verder (feed-forward). Een volgende laag kan op het resultaat van de vorige voortbouwen. Uiteindelijk berekent het model welk volgend token waarschijnlijk is. Het gekozen token wordt aan de tekst toegevoegd en het proces begint opnieuw, totdat het antwoord klaar is."
  - heading: "3. Een antwoord voorspellen is niet hetzelfde als alleen maar raden"
    paragraphs:
      - "Om een eenvoudig voorbeeld te geven: bij de vraag welke kleur de vierde planeet vanaf de zon heeft, kan een model eerst de relatie met Mars leggen en vervolgens de kleur afleiden. Die tussenstap hoeft niet in het zichtbare antwoord te staan. Het produceren van het volgende token is dus de manier waarop het antwoord naar buiten komt, maar zegt niet alles over de berekeningen die er vanbinnen aan voorafgaan."
      - "Sommige modellen kunnen bovendien extra rekentijd besteden aan een moeilijke vraag, bijvoorbeeld door tussenstappen te genereren, een andere aanpak te proberen of een resultaat te controleren. Onderzoek maakt steeds meer zichtbaar van zulke interne mechanismen, maar we begrijpen nog niet precies alle berekeningen. Een overtuigend antwoord is geen garantie dat het klopt, en zulke vermogens bewijzen op zichzelf ook geen bewustzijn."
  - heading: "4. Er is een verschil tussen weten, onthouden en leren"
    paragraphs:
      - "Stel dat je het brein vertelt hoe je een nieuw project hebt genoemd. Het kan die informatie meteen gebruiken terwijl je ermee praat. Dat betekent nog niet dat het zijn opleiding heeft aangepast. Bij een gewone aanroep van een LLM blijven de geleerde gewichten meestal hetzelfde; de actuele vraag en het gesprek vormen tijdelijke context, als een kladpapier dat bij deze ene taak voor het brein ligt. Het model kan die informatie gebruiken zonder de tijdens zijn opleiding geleerde vaardigheden te veranderen."
      - "Als de applicatie de projectnaam bijvoorbeeld in een notitie of database opslaat, kan zij die informatie bij een volgende taak weer aan het model aanbieden. Dit is extern, duurzaam geheugen: als een notitieboek dat je ook bij de volgende taak weer kunt raadplegen. Het systeem kan op die manier nieuwe ervaringen hergebruiken zonder het brein zelf opnieuw te trainen. Er wordt ook onderzoek gedaan naar modellen die tijdens gebruik echt nieuwe kennis of vaardigheden in hun interne toestand of gewichten kunnen vastleggen. Dat is een andere en moeilijkere vorm van leren."
  - heading: "5. De zintuigen: verbinding met de wereld"
    paragraphs:
      - "Een brein kan pas iets met de wereld doen als informatie het bereikt. Bij een digitale assistent zijn dat bijvoorbeeld je getypte vraag, beelden van een camera, geluid via een microfoon, documenten of gegevens die uit een informatiesysteem worden opgehaald. Multimodale modellen kunnen meerdere soorten invoer verwerken, maar ook zij moeten die informatie daadwerkelijk krijgen of kunnen ophalen."
      - "Het is daarom belangrijk onderscheid te maken tussen wat een model tijdens zijn opleiding heeft geleerd en wat het op het moment van een vraag werkelijk kan waarnemen. Een sterker brein heeft niet automatisch toegang tot het nieuws van vandaag, jouw agenda of jouw bestanden. De toepassing moet die toegang afzonderlijk mogelijk maken."
      - "Als je de assistent vraagt wat er in het actuele nieuws gebeurt, kan het taalmodel eerst bedenken welke zoekvragen nodig zijn. De regie stuurt die vragen naar een zoekmachine. Die levert bijvoorbeeld titels, korte tekstfragmenten en links terug. Vervolgens kan de agent relevante pagina’s laten openen en de oorspronkelijke tekst opvragen."
      - "Bij veel of lange teksten kan de uitvoeringssoftware de tekst in stukken verdelen, gerichte passages laten zoeken of een ander model vragen om een samenvatting te maken. Het taalmodel krijgt de relevante resultaten terug, kan bronnen vergelijken en aanvullende zoekvragen stellen, en maakt uiteindelijk een antwoord met bronverwijzingen. Het heeft de nieuwe feiten niet automatisch aan zijn opleiding toegevoegd: ze zijn voor deze taak beschikbaar gemaakt."
  - heading: "6. De handen en gereedschappen: van bedenken naar doen"
    paragraphs:
      - "Een kaal model kan bijvoorbeeld bedenken dat een afspraak in je agenda moet worden gezet, maar kan die afspraak niet zelf vastleggen. Daarvoor is een gereedschap nodig, zoals een agenda-integratie. Op dezelfde manier kunnen zoekmachines, rekenprogramma's, databases en andere software het model in staat stellen informatie op te halen, nauwkeurig te rekenen of iets in de echte wereld te veranderen."
      - "Het model kan aangeven welke functie het wil gebruiken en met welke gegevens. De uitvoeringssoftware moet vervolgens controleren of dat mag, de functie aanroepen en het resultaat teruggeven aan het model. Zo wordt de uitkomst van een handeling weer een nieuwe waarneming. Het kunnen bedenken van een actie is iets anders dan de bevoegdheid om die actie daadwerkelijk uit te voeren."
      - "AI hoeft niet zelf aan de knoppen te zitten. Je kunt AI ook vragen om gewone software te schrijven die volgens vooraf vastgelegde regels werkt. Denk aan een programma dat een betaling tegenhoudt als de vereiste goedkeuring ontbreekt. Mensen en andere AI's kunnen de regels, de code en de tests controleren voordat het programma in gebruik wordt genomen. Vervolgens voert het programma die regels uit zonder dat een taalmodel opnieuw hoeft te bepalen wat er mag gebeuren. Vooral bij kritische systemen kan dit risico’s aanzienlijk beperken: je kunt beter onderzoeken wat het programma doet en waarom, al moet je nog steeds nagaan of de regels en de software kloppen. Dat biedt ook een aanknopingspunt voor wetgeving: kijk vooral naar welke kritische beslissingen een AI-systeem zelfstandig mag nemen en welke controleerbare waarborgen daarbij nodig zijn."
  - heading: "7. De regie: hoe er een agent ontstaat"
    paragraphs:
      - "De software rondom het brein die het geheugen, de zintuigen en gereedschappen samenbrengt en de stappen tijdens een taak organiseert, wordt vaak een harness genoemd. Samen met het model maakt die omgeving het mogelijk om een doel na te streven: informatie verzamelen, een beslissing nemen, iets uitvoeren en controleren wat er gebeurd is. Zo'n geconfigureerde taakuitvoerder noemen we een AI-agent."
      - "Vraag bijvoorbeeld aan een agent om een geschikt moment voor een afspraak te vinden. De agent kan je agenda raadplegen, de beschikbare momenten vergelijken en een voorstel doen. Als je toestemming geeft en het gereedschap beschikbaar is, kan hij de afspraak vastleggen en controleren of dit gelukt is. Het model levert de intelligentie om de situatie te interpreteren; de harness organiseert de uitvoering en de mens of organisatie bepaalt het doel en de grenzen."
  - heading: "8. Van één agent naar een samenwerkend team"
    paragraphs:
      - "Net als bij mensen kunnen meerdere agents verschillende rollen vervullen. Bij een onderzoek kan de ene agent bronnen verzamelen, een andere agent de beweringen controleren en een derde de resultaten verwerken. Ze kunnen hetzelfde taalmodel gebruiken of verschillende modellen, maar krijgen ieder hun eigen taak en relevante informatie. Ze kunnen samenwerken via gedeelde documenten, berichten en gereedschappen, met een vorm van regie die het geheel samenbrengt."
      - "Meer agents maken een systeem niet vanzelf slimmer of betrouwbaarder. Bij een team moet informatie goed worden overgedragen, moeten fouten worden ontdekt en moet duidelijk zijn wie welke handeling mag uitvoeren. De kwaliteit van de organisatie rondom het brein is daarom minstens zo relevant als de kwaliteit van het brein zelf."
keyPoints:
  - "Het LLM is het getrainde rekenmodel: het brein. Het verwerkt informatie en kan redeneren, maar heeft op zichzelf geen zelfstandig handelend lichaam."
  - "De digitale assistent ontstaat door het brein te verbinden met zintuigen, geheugen, gereedschappen en uitvoeringssoftware."
  - "Bij een agent worden die onderdelen georganiseerd rond een doel. Bij een team werken meerdere agenten samen; bevoegdheden, controles en verantwoordelijkheid blijven nodig."
  - "AI kan helpen om controleerbare software te ontwerpen en te bouwen, zonder tijdens de uitvoering zelf kritische beslissingen te hoeven nemen."
modelComponent: llm-agent-workflow
modelLimitations:
  - "Dit zijn schematische voorbeelden van taakuitvoering: geen echte toolaanroepen of registratie van de interne berekeningen van een model."
  - "De precieze stappen, rechten en taakverdeling verschillen per applicatie. Een aanvullende specialist of controle is niet altijd nodig of beschikbaar."
plainLanguage:
  title: Van taalmodel naar digitale assistent
  intro: "Stel je een buitengewoon goed opgeleid brein voor, maar zonder ogen, oren of handen. Het kan een vraag begrijpen, verbanden leggen en een oplossing bedenken, maar kan niet zelf waarnemen wat er in de wereld gebeurt of daar iets veranderen. Dat is een nuttige manier om een taalmodel te begrijpen. Pas wanneer we het een digitaal lichaam geven en een taak toewijzen, ontstaat een assistent."
  sections:
  - heading: De opleiding van het brein
    paragraphs:
    - "Een taalmodel heeft tijdens zijn opleiding met enorme hoeveelheden tekst leren werken. De computer zet tekst om in getallen. Door steeds te oefenen met het voorspellen van het volgende stukje tekst leert het model taal, verbanden en manieren om informatie te combineren. Net als iemand die na zijn opleiding aan het werk gaat, kan het die geleerde vaardigheden toepassen op vragen en problemen die het nog nooit eerder heeft gezien."
  - heading: Ogen en oren om de wereld waar te nemen
    paragraphs:
    - "Een mens gebruikt ogen en oren om nieuwe informatie te krijgen. Een digitale assistent heeft andere zintuigen: je getypte vraag, beelden, geluid, documenten of gegevens uit een gekoppeld informatiesysteem. Als je vraagt naar het nieuws van vandaag, moet de assistent bijvoorbeeld een zoekmachine gebruiken, de gevonden pagina’s laten lezen en de relevante informatie vergelijken. Om te weten wat er vandaag is gebeurd, heeft het taalmodel actuele informatie nodig."
  - heading: Een werkgeheugen en een notitieboek
    paragraphs:
    - "Een mens kan informatie even in gedachten houden en iets opschrijven om het later terug te vinden. Zo kan een AI-assistent de informatie in het huidige gesprek gebruiken als een soort tijdelijk werkgeheugen. De toepassing kan daarnaast bijvoorbeeld jouw voorkeuren en eerdere afspraken in een digitaal notitieboek bewaren, zodat die informatie bij een toekomstige vraag weer aan het brein kan worden aangeboden. Dat is iets anders dan het brein zelf opnieuw opleiden."
  - heading: Handen, gereedschappen en regie
    paragraphs:
    - "Een arts, timmerman of kantoormedewerker kan met zijn kennis pas echt iets bereiken als hij toegang heeft tot de juiste instrumenten. Ook een digitale assistent heeft gereedschap nodig: bijvoorbeeld een kalender om een afspraak te maken, een rekenprogramma om cijfers exact te berekenen of documentsoftware om een PDF-bestand te maken. Het taalmodel kan bedenken welk gereedschap nodig is, maar het is de gekoppelde software die de handeling werkelijk uitvoert."
    - "De software die het geheel organiseert, noemen we de harness. Die geeft de opdracht en de benodigde informatie aan het brein, regelt de toegang tot de gereedschappen en controleert wat er na uitvoering terugkomt. Vergelijk het met de verbinding tussen een brein en de rest van het lichaam, aangevuld met de afspraken en procedures van een werkplek. Zo kan een AI-assistent in meerdere stappen aan een taak werken."
  - heading: Een digitale medewerker met een baan en bevoegdheden
    paragraphs:
    - "Net zoals mensen verschillende beroepen kunnen uitoefenen, kan hetzelfde taalmodel bijvoorbeeld de rol krijgen van onderzoeker, programmeur of secretariaatsmedewerker. Een AI-agent is zo’n digitale taakuitvoerder: een brein met een opdracht, instructies, gereedschappen en grenzen. Een onderzoeker heeft vooral toegang nodig tot bronnen en documenten, een programmeur tot code en tests, en een secretariaatsmedewerker tot de agenda en eventueel e-mail."
    - "Wie een afspraak voor je mag voorstellen, mag die niet vanzelf inplannen, en zeker niet zomaar een betaling uitvoeren. De organisatie bepaalt welke verantwoordelijkheden bij de functie horen, welke rechten nodig zijn en voor welke handelingen een mens akkoord moet geven. De software moet die grenzen daadwerkelijk bewaken. Weten hoe je iets kunt doen, betekent niet dat je het ook mag doen."
  - heading: AI kan software bouwen zonder zelf aan de knoppen te zitten
    paragraphs:
    - "AI kan helpen een programma te schrijven dat altijd dezelfde vastgelegde regels toepast. Denk aan een systeem dat een betaling alleen uitvoert als de benodigde goedkeuring aanwezig is. Mensen en andere AI-systemen kunnen de regels, code en tests controleren voordat het programma in gebruik wordt genomen. Vervolgens hoeft het taalmodel niet iedere keer opnieuw te beslissen wat er moet gebeuren. Bij kritische systemen kan dit de uitvoering beter controleerbaar maken, al moet ook de gewone software zorgvuldig worden getest."
  - heading: Van één medewerker naar een team
    paragraphs:
    - "Zoals op een werkplek verschillende mensen samenwerken, kunnen meerdere agents elk een eigen taak krijgen. De een zoekt bronnen, een ander beoordeelt de feiten, een derde schrijft het verslag. Ze kunnen informatie en resultaten aan elkaar doorgeven. Meer agents zijn niet vanzelf beter: goede taakverdeling, betrouwbare informatie, duidelijke bevoegdheden en controle blijven nodig. De mens of organisatie blijft verantwoordelijk voor het doel en de grenzen."
  takeaway: "Een taalmodel is het getrainde brein; een AI-agent ontstaat pas als we het brein zintuigen, geheugen, gereedschap, regie en een taak met duidelijke bevoegdheden geven."
draft: false
outlineNotes:
- heading: 'De kapstok: een brein zonder eigen lichaam'
  detail: Stel je een buitengewoon goed opgeleid brein voor dat niet zelf naar buiten kan kijken, niets kan aanraken en geen zelfstandig toegang heeft tot de wereld om zich heen.
- heading: '1. Het brein: van neuronen naar geleerd gedrag'
  detail: Het belangrijkste bouwmateriaal van diepe neurale netwerken is een wiskundige bewerking met instelbare getallen.
- heading: '2. Van zintuigen naar brein: taal als numerieke invoer'
  detail: Om de verbinding tussen zintuiglijke invoer en het brein concreet te maken, geeft dit schema het hele proces van tekst tot antwoord weer.
- heading: '3. In het brein: wat doet een transformerlaag?'
  detail: In een gangbare decoder-only transformer worden de vectoren van alle tokenposities door een opeenvolging van blokken verwerkt.
- heading: 4. Van brein naar antwoord
  detail: De laatste transformerlaag levert een numerieke representatie op.
- heading: '5. De opleiding: hoe een LLM wordt getraind'
  detail: Een verzameling data wordt voorbereid en verwerkt tot tokenreeksen.
- heading: '6. In het brein: hoe ontstaat redeneren?'
  detail: Het volgende token is niet noodzakelijk het resultaat van eenvoudige woordstatistiek.
- heading: '7. Geheugen en leren: wat verandert er na de opleiding?'
  detail: 'De klassieke LLM heeft nog een tweede belangrijke beperking, naast het ontbreken van eigen zintuigen en een lichaam: hij is na zijn opleiding doorgaans een bevroren netwerk.'
- heading: '8. Het digitale lichaam: zintuigen, geheugen en gereedschappen'
  detail: 'We hebben tot nu toe vooral binnen het brein gekeken: hoe de transformer leert, rekent, schrijft en redeneert.'
- heading: 9. Agents, harnesses en samenwerking
  detail: Een brein kan een beslissing formuleren; de AI-assistent kan zo'n beslissing vervolgens uitvoeren wanneer de applicatie de nodige functies beschikbaar stelt.
- heading: 10. Wat begrijpen we wel en wat nog niet?
  detail: Een modern LLM kan heel overtuigend een fout antwoord formuleren.
- heading: 11. Een korte geschiedenis van de LLM
  detail: De ontwikkelingen bouwen op elkaar voort.
- heading: 12. Actuele stand van zaken — december 2026
  detail: Onderzoek uit de laatste zes maanden richt zich niet alleen op betere prestaties, maar ook op het begrijpen en ontwikkelen van interne computationele processen en de omgeving waarin modellen werken.
- heading: De meest accurate samenvatting
  detail: Een LLM is een groot geleerd computationeel systeem, doorgaans gebaseerd op een transformer of een verwante architectuur.
---

## De kapstok: een brein zonder eigen lichaam

Stel je een buitengewoon goed opgeleid brein voor dat niet zelf naar buiten kan kijken, niets kan aanraken en geen zelfstandig toegang heeft tot de wereld om zich heen. Het kan informatie verwerken, redeneren en een antwoord formuleren. Maar zonder dat iemand informatie aanlevert en zijn berekeningen laat uitvoeren, onderneemt het niets.

Dit is een nuttige metafoor voor een kaal, getraind **Large Language Model (LLM)**. Een LLM is in werkelijkheid een neuraal rekenmodel: een netwerk met geleerde parameters dat invoer verwerkt en doorgaans tokens genereert. Bij klassieke inference blijven de eenmaal geleerde gewichten vast. Met die opleiding kan het toch een enorme variatie aan nieuwe problemen oplossen. Het brein uit onze vergelijking wordt pas een digitale assistent als we het verbinden met de ontbrekende onderdelen.

::LlmVisual{visual="visual-01"}
::

Er zijn zes functies in deze kaart. **Het brein** levert het geleerde vermogen om informatie te verwerken; de **zintuigen** leveren de invoer. **Geheugen** houdt beschikbare kennis en ervaringen vast, terwijl **gereedschappen** een antwoord of plan in een echte berekening of handeling kunnen omzetten. De **regie** verbindt deze onderdelen en organiseert de taak. De **mens of organisatie** stelt het doel, de grenzen en de verantwoordelijkheid vast.

Een agent is niet een nieuw soort hersencel in het LLM, maar een geconfigureerde digitale taakuitvoerder die dit geheel gebruikt. In dit artikel beginnen we daarom bij het brein, gaan we vervolgens naar zijn opleiding en vermogen om te leren, en bouwen we daarna het digitale lichaam en de agent op.

- **[1–4 · Brein en zintuigen](#_1-het-brein-van-neuronen-naar-geleerd-gedrag)** — Hoe numerieke representaties, transformerlagen en tokenproductie werken.
- **[5–7 · Opleiding en geheugen](#_5-de-opleiding-hoe-een-llm-wordt-getraind)** — Hoe kennis ontstaat, hoe het model redeneert en hoe nieuwe ervaring kan worden vastgehouden.
- **[8 · Het digitale lichaam](#_8-het-digitale-lichaam-zintuigen-geheugen-en-gereedschappen)** — Hoe invoer, geheugen, gereedschappen en bevoegdheden worden gekoppeld.
- **[9 · Regie, agents en samenwerking](#_9-agents-harnesses-en-samenwerking)** — Hoe de harness een taak bestuurt en meerdere agents een team vormen.

## 1. Het brein: van neuronen naar geleerd gedrag

*[Kapstok: Brein](#fig-kapstok) — Waaruit de opgeleide neurale kern bestaat.*

Het belangrijkste bouwmateriaal van diepe neurale netwerken is een wiskundige bewerking met instelbare getallen. Een eenvoudig kunstmatig neuron combineert invoerwaarden met gewichten, telt een bias op en past daarop een activatiefunctie toe. Het heeft geen menselijke intelligentie op zichzelf. Miljoenen of miljarden van zulke berekeningen kunnen samen een rijke functie vormen.

::LlmVisual{visual="visual-02"}
::

::LlmVisual{visual="visual-03"}
::

Een netwerk met miljarden parameters heeft niet noodzakelijk miljarden afzonderlijke neuronen. Een dicht verbonden laag kan bijvoorbeeld al veel parameters bevatten doordat elke invoercomponent met iedere uitvoercomponent kan worden verbonden. De parameters vormen samen modelgewichten, opgeslagen in bestanden en geladen in het geheugen van accelerators zoals GPU's of TPU's.

## 2. Van zintuigen naar brein: taal als numerieke invoer

*[Kapstok: Zintuigen → brein](#fig-kapstok) — Hoe aangeleverde tekst wordt omgezet naar representaties.*

Om de verbinding tussen zintuiglijke invoer en het brein concreet te maken, geeft dit schema het hele proces van tekst tot antwoord weer. De onderdelen worden in de volgende hoofdstukken een voor een uitgewerkt.

::LlmVisual{visual="visual-04"}
::

### Tokenisatie

Computers verwerken geen woorden zoals mensen dat doen. Een tokenizer vertaalt tekst naar een reeks gehele getallen, de token-ID's. Een vocabulaire bevat daarbij vaak veelgebruikte woorddelen en symbolen; zeldzame woorden kunnen worden opgesplitst. De exacte segmentatie is modelafhankelijk. Een token is dus niet hetzelfde als een woord. [2]

### Embeddings en betekenis

Een token-ID verwijst meestal naar een geleerde vector, en iedere vector heeft een groot aantal numerieke componenten. Dit heet een embedding. In zo'n ruimte kunnen gerelateerde woorden en concepten bepaalde structurele verbanden krijgen. De oorspronkelijke vector is echter nog geen definitieve betekenis in de context: de transformer zal haar in latere lagen herhaaldelijk bijwerken.

::LlmVisual{visual="visual-05"}
::

Dat is een groot verschil ten opzichte van een woordenboek. Niet alleen de identiteit van een woord, maar ook de informatie over de omliggende context bepaalt de interne toestand. Positionele informatie is eveneens nodig: *de hond bijt de man* betekent iets anders dan *de man bijt de hond*. Oorspronkelijke transformers voegden positionele coderingen toe; veel moderne varianten gebruiken andere technieken, zoals rotary position embeddings (RoPE). [1,3]

## 3. In het brein: wat doet een transformerlaag?

*[Kapstok: Brein](#fig-kapstok) — Hoe de kern informatie intern combineert en transformeert.*

In een gangbare decoder-only transformer worden de vectoren van alle tokenposities door een opeenvolging van blokken verwerkt. Elk blok bevat twee kernbewerkingen: causal self-attention en een feed-forward netwerk. Deze combineren en transformeren informatie, terwijl residual connections een doorgang bieden voor de reeds aanwezige representatie. [1]

### Attention: welke informatie is relevant?

De betekenis van de volgende zin hangt af van informatie die eerder in de zin staat. In *De pianist speelde een tango en hij …* moeten eerdere woorden kunnen bijdragen aan de verwerking van *hij*. Attention biedt een geleerd mechanisme om informatie uit andere posities op te halen. Bij een autoregressief model mogen posities alleen zichzelf en eerdere posities gebruiken; toekomstige tokens worden gemaskeerd.

::LlmVisual{visual="visual-06"}
::

In technisch opzicht produceert het netwerk voor ieder token drie vectoren: een **query** (wat is hier relevant?), een **key** (welke overeenkomst kan deze positie bieden?) en een **value** (welke informatie kan worden overgedragen?). De query's en keys worden met elkaar vergeleken; de resulterende aandachtsgewichten bepalen hoe de values worden gecombineerd. Meerdere heads kunnen gelijktijdig verschillende relaties verwerken.

::LlmVisual{visual="visual-07"}
::

### Feed-forward netwerken: wat doen we met de informatie?

In klassieke transformerblokken volgt een feed-forward netwerk, vaak MLP genoemd. Het voert per positie een geleerde niet-lineaire transformatie uit, aanvankelijk vaak naar een grotere interne dimensie en vervolgens terug. Daardoor kan het combinaties van eigenschappen verwerken die een enkele lineaire transformatie niet zou kunnen uitdrukken. Moderne modellen gebruiken ook gated varianten, of meerdere selectief geactiveerde netwerken.

::LlmVisual{visual="visual-08"}
::

Doordat veel van deze blokken op elkaar volgen, kan een model een concept in een eerdere laag vormen en in een latere laag gebruiken voor een volgende bewerking. Lagen hebben echter geen vaste universele taken. Functies kunnen verspreid zijn over vele neuronen, heads en lagen; verschillende computationele circuits kunnen elkaar overlappen.

### Wat doet een transformerblok concreet?

De term *transformatie van een vector* blijft abstract zolang we niet laten zien welke inhoudelijke functie dat kan hebben. Denk aan een transformerblok als een kleine, geleerde bewerkingsstap in een groter programma. Attention brengt informatie vanuit andere tokenposities naar de huidige positie; het feed-forward netwerk kan vervolgens op basis van de aanwezige informatie nieuwe combinaties en kenmerken berekenen. De uitkomsten vullen de bestaande representatie aan. Dit is geen strikte taakverdeling tussen aandacht en kennis, maar een nuttige manier om hun verschillende wiskundige functies te begrijpen.

#### Voorbeeld A — informatie terugvinden en combineren

Stel dat de invoer de twee feiten bevat: “Kist A is rood. Kist B is blauw.” Vervolgens vragen we naar de kleur van kist A of B. Een model moet het juiste object uit de vraag koppelen aan de relevante informatie in de eerdere tekst. Hieronder maken we die verwerking concreet met een sterk vereenvoudigd netwerk van slechts enkele dimensies.

:::ModelDisclosure{title="Attention en feed-forward: reken zelf mee" description="Kies een doel en volg de attentiongewichten en de activaties." locale="nl"}
::LlmVisual{visual="visual-09"}
::
:::

Dit laat inhoudelijk zien waarom de volgorde relevant is. Een MLP kan per positie iets berekenen met informatie die attention kort daarvoor uit andere posities heeft aangevoerd. Het voorbeeld is geen bewering dat echte modellen precies één rood-neuron of één blauw-neuron bevatten. De gebruikte combinaties van interne kenmerken ontstaan tijdens training, zijn doorgaans verdeeld over veel componenten en kunnen onder meer door gated activaties en andere circuits worden uitgevoerd.

#### Voorbeeld B — een patroon leren gebruiken zonder nieuwe training

Een daadwerkelijk onderzocht voorbeeld van samenwerking tussen transformerlagen is het mechanisme van *induction heads*. Onderzoekers ontdekten in kleine aandacht-netwerken dat twee attention heads samen een eenvoudige in-contextbewerking kunnen uitvoeren. Wanneer de reeks [A][B] eerder voorkwam, kan een volgende [A] de voorspelling van [B] stimuleren, ook als de A- en B-tokens willekeurig gekozen zijn. [30]

::LlmVisual{visual="visual-10"}
::

De inhoudelijke implicatie is belangrijk: het model kan een relatie gebruiken die net in de prompt is ontstaan, zonder dat een programmeur die relatie expliciet heeft vastgelegd of het model opnieuw is getraind. Dit biedt een concrete vorm van in-context learning. Niet elke vorm van in-context learning is hiermee verklaard; het is een voorbeeld van een gevonden mechanisme.

#### Voorbeeld C — een geleerd concept toepassen op een vervolgvraag

Wat weet de transformer over de wereld, en hoe kan hij dat toepassen? Feed-forward netwerken kunnen geleerde associaties bevatten: onderzoek naar transformer-MLP's vond dat interne sleutels samenhangen met tekstpatronen, en dat de bijbehorende values bijdragen aan de uiteindelijke tokenvoorkeur. In combinatie met attention en andere bewerkingen kunnen zulke associaties worden toegepast in een nieuwe context. Dit is een bruikbare experimentele interpretatie, niet de bewering dat alle feiten in losse MLP-neuronen liggen opgeslagen. [31]

::LlmVisual{visual="visual-11"}
::

::LlmVisual{visual="visual-12"}
::

Het woord Mars hoeft nergens in het zichtbare antwoord te verschijnen. Dat is precies het onderscheid tussen tokenproductie en interne berekening: tijdens de verwerking kan het netwerk informatie vormen die als argument voor latere bewerkingen dient. Het voorbeeld maakt de functie van opeenvolgende transformerblokken daarmee tastbaar. De recentere experimenten met interne berekeningen en causale interventies worden uitgebreider besproken in de sectie over de actuele stand van zaken.

### Mixture of Experts (MoE)

Bij sommige moderne modellen wordt het feed-forward gedeelte opgesplitst in een verzameling subnetwerken. Een geleerde router selecteert bij een token welke experts worden ingezet; hun uitkomsten worden gewogen gecombineerd. Dit heet sparse Mixture of Experts. Het maakt een model met veel totale parameters mogelijk zonder bij iedere tokenberekening alle parameters te activeren. [4]

::LlmVisual{visual="visual-13"}
::

De term expert kan misleidend zijn. Het hoeft niet te gaan om een afzonderlijke wiskundige of juridische AI. De expert is meestal een onderdeel van het grotere netwerk, waarvan de functionele voorkeuren grotendeels geleerd worden. MoE is ook niet de enige manier waarop neurale specialisatie kan ontstaan: een dicht netwerk kan zelf computationele circuits ontwikkelen.

## 4. Van brein naar antwoord

*[Kapstok: Brein → uitvoer](#fig-kapstok) — Hoe de kern uit een interne toestand het volgende token genereert.*

De laatste transformerlaag levert een numerieke representatie op. Een uitvoerprojectie zet de representatie op de relevante tokenpositie om in een score voor iedere mogelijke volgende token-ID. Deze scores heten *logits*. Via softmax ontstaan daaruit kansen. Vervolgens kan de decoder het token met de hoogste score kiezen (greedy decoding), of uit de verdeling bemonsteren, eventueel na toepassing van regels zoals top-k of top-p.

:::ModelDisclosure{title="Temperatuur en tokenkansen" description="Verander de temperatuur en bekijk hoe de kansverdeling verandert." locale="nl"}
::LlmVisual{visual="visual-14"}
::
:::

Voor een volledig antwoord herhaalt het model deze procedure. Iedere gekozen token wordt als aanvullende context gebruikt voor de volgende voorspelling, tot een stoptoken of andere stopvoorwaarde wordt bereikt. Ook intern geproduceerde redeneertokens kunnen deel van deze context worden. Dat is het autoregressieve principe.

::LlmVisual{visual="visual-15"}
::

### Context, cache en geheugen

Een model kan alleen rechtstreeks rekening houden met informatie die via beschikbare invoer of interne toestanden in de berekening terechtkomt. Een contextvenster bepaalt hoeveel tokens tegelijk kunnen worden verwerkt. Het is geen garantie dat ieder detail daarin even goed wordt benut. De KV-cache bewaart in veel decoderarchitecturen eerder berekende keys en values, waardoor deze niet voor iedere volgende token opnieuw hoeven te worden berekend. Dit is werkgeheugen van de uitvoering, niet een permanente aanpassing van modelgewichten.

Gewone volledige attention heeft bij het verwerken van lange reeksen een kwadratische hoeveelheid onderlinge scoreberekeningen. Technieken zoals FlashAttention verminderen het geheugenverkeer voor exacte attention; grouped-query attention (GQA) deelt key/value-representaties over groepen query-heads. Andere architecturen beperken of structureren de attention zelf. [5,6]

| Waar zit informatie? | Wat gebeurt ermee? |
| --- | --- |
| Modelgewichten | Langdurige, geleerde representaties en berekeningsmechanismen. Normaal vast tijdens inference. |
| Context | Informatie die deze aanvraag meekrijgt: vraag, eerdere berichten, documenten of toolresultaten. |
| Activaties en KV-cache | Tijdelijke numerieke toestanden van de verwerking. Niet noodzakelijk toegankelijk tussen afzonderlijke sessies. |
| Extern geheugen | Een applicatie kan gegevens opslaan en later opnieuw aan het model aanbieden. Dit is geen automatische retraining. |

## 5. De opleiding: hoe een LLM wordt getraind

*[Kapstok: Brein · opleiding](#fig-kapstok) — Hoe het rekenmodel zijn gewichten en vermogens ontwikkelt.*

### Pretraining: de basis

Een verzameling data wordt voorbereid en verwerkt tot tokenreeksen. Het neurale netwerk krijgt vervolgens een reeks posities te zien en voorspelt voor iedere relevante positie het volgende token, zonder toegang tot toekomstige tokens. Het juiste vervolg is in de trainingsdata aanwezig en levert daarom automatisch een leersignaal op. Dit heet self-supervised learning.

De trainingsfout (loss) geeft aan in hoeverre het model de juiste vervolgtokens onvoldoende waarschijnlijk maakt. Backpropagation berekent voor de trainbare parameters de gradiënten van die fout; een optimizer gebruikt deze om kleine aanpassingen te doen. Dit gebeurt door vele lagen heen en wordt herhaald over enorme hoeveelheden voorbeelden. Miljoenen kleine aanpassingen kunnen samen veel complexere interne berekeningsmechanismen vormen. De ontwikkelaar programmeert de leerprocedure, maar niet iedere gevonden interne strategie.

::LlmVisual{visual="visual-16"}
::

::LlmVisual{visual="visual-17"}
::

Het model moet zowel frequent voorkomende tekstpatronen als minder directe samenhangen leren. Het kan trainingsmateriaal memoriseren en generaliseren; beide verschijnselen bestaan. Onderzoek naar schaalwetten liet bovendien zien dat niet uitsluitend méér parameters, maar ook een passende hoeveelheid data en trainingscompute van belang zijn. [7,8]

### Post-training: van basismodel naar assistent en redeneermodel

Een basismodel is geoptimaliseerd voor taalmodellering. Een assistent moet een vraag juist beantwoorden in plaats van alleen plausibel verder schrijven. Daarom volgen bij veel modellen aanvullende training en aanpassing, vaak in meerdere overlappende fasen.

| Methode | Doel en leersignaal |
| --- | --- |
| Supervised fine-tuning (SFT) | Goed voorbeeldgedrag, instructies en gewenste antwoorden demonstreren. Het model leert geselecteerde targetreeksen na te volgen. |
| RLHF / voorkeurstraining | Voorkeuren van menselijke beoordelaars of andere feedbackbronnen gebruiken. RLHF kan een getraind beloningsmodel combineren met reinforcement learning. [9] |
| DPO | Vergelijkende voorkeuren rechtstreeks optimaliseren op gekozen en afgewezen antwoorden, zonder de gebruikelijke afzonderlijke RL-loop. [10] |
| Redeneertraining met RL | Beloningen voor bijvoorbeeld verifieerbare einduitkomsten. Het netwerk kan betere strategieën leren, inclusief controle en heroverweging. [11] |
| Distillatie / synthetische data | Een model kan leren van voorbeelden, antwoorden of redeneertrajecten van andere modellen of geverifieerde procedures; kwaliteit en selectie van die data zijn cruciaal. [11] |

Dit zijn geen verplicht opeenvolgende stappen, en leveranciers gebruiken uiteenlopende methoden. Ook reinforcement learning garandeert geen betrouwbare redenering: het optimaliseert het gekozen beloningssignaal. Een onvoldoende goede beloning kan ongewenst gedrag bevorderen. De uiteindelijke uitvoer kan nog steeds via volgende-tokenvoorspelling gevormd worden, zelfs als dat niet meer het enige trainingsdoel is.

## 6. In het brein: hoe ontstaat redeneren?

*[Kapstok: Brein · denken](#fig-kapstok) — Hoe geleerde berekeningen en extra redeneerinspanning samenwerken.*

Het volgende token is niet noodzakelijk het resultaat van eenvoudige woordstatistiek. Om voor veel contexten juiste antwoorden aannemelijk te maken, kan een netwerk relaties leren en tussenliggende representaties construeren. Een model dat getraind is op zetten uit het spel Othello bleek bijvoorbeeld een interne representatie van de bordtoestand te ontwikkelen, zonder expliciet de regels of een afbeelding van het bord te ontvangen. Interventies op die representatie beïnvloedden de volgende voorgestelde zet. [12]

Er zijn verschillende manieren waarop een model extra berekeningen voor een antwoord kan uitvoeren. Die worden in discussies vaak onder dezelfde term *redeneren* samengevoegd, terwijl ze technisch verschillend zijn.

::LlmVisual{visual="visual-18"}
::

::LlmVisual{visual="visual-19"}
::

### Rekentijd tijdens gebruik: test-time compute

Een redeneermodel kan getraind zijn om bij moeilijke taken extra tokens of andere bewerkingen te besteden aan het proberen van strategieën, controleren van tussenresultaten en heroverwegen van antwoorden. Meer rekentijd kan helpen, maar geldt niet als bewijs dat het model een werkelijk correcte of controleerbare methode gebruikt. Bij de nieuwste modellen kunnen gebruikers vaak een niveau van redeneerinspanning kiezen. Ook zoekstrategieën over meerdere kandidaten of een externe verifier kunnen het totale systeem verbeteren; dat zijn weer afzonderlijke mechanismen.

## 7. Geheugen en leren: wat verandert er na de opleiding?

*[Kapstok: Brein · geheugen](#fig-kapstok) — Wanneer nieuwe informatie slechts tijdelijk aanwezig is en wanneer zij duurzaam wordt opgeslagen.*

De klassieke LLM heeft nog een tweede belangrijke beperking, naast het ontbreken van eigen zintuigen en een lichaam: hij is na zijn opleiding doorgaans een bevroren netwerk. Een afgeleverde modelversie bevat de gewichten die in eerdere trainingsfasen zijn gevormd. Het model kan die kennis en vaardigheden vervolgens toepassen op ontelbare nieuwe situaties, maar de gewichten veranderen niet automatisch omdat het model een nieuwe vraag beantwoordt, een fout ontdekt of een gebruiker corrigeert.

Met “eenmalig geleerd” bedoelen we hier niet dat het model slechts één trainingsronde of één soort training heeft gehad; het kan vele fasen doorlopen en later door de ontwikkelaar opnieuw worden getraind. Het gaat om de scheiding tussen het trainbare model tijdens ontwikkeling en de vaste modelversie tijdens regulier gebruik. Moderne modellen zijn overigens vaak nog steeds op deze manier in productie ingezet. Het is dus niet alleen een verschil tussen oude en nieuwe modellen, maar tussen verschillende mechanismen om daadwerkelijk te leren.

::LlmVisual{visual="visual-20"}
::

### Veel kunnen bereiken zonder iets permanent nieuws te leren

Een bevroren LLM is niet beperkt tot het reproduceren van wat het letterlijk in de trainingsdata heeft gezien. Het heeft algemene taalvaardigheid, interne kennisrepresentaties en bewerkingsmechanismen geleerd. Daardoor kan het eerder onbekende teksten samenvatten, nieuwe voorbeelden classificeren, een unieke programmeeropdracht uitwerken of puzzels oplossen die niet letterlijk in zijn training voorkwamen. Een intelligent systeem kan met dezelfde geleerde rekenmethode steeds andere problemen oplossen, zoals een rekenmachine met een ongewijzigd programma steeds nieuwe sommen uitrekent.

Al bij GPT-3 zagen onderzoekers dat een model nieuwe taakpatronen uit voorbeelden in de prompt kon gebruiken zonder gradiënten of gewichtsaanpassingen: *in-context learning*. [21] Het model kan zich dus tijdens de huidige interactie aanpassen. Maar als de nieuwe context niet wordt bewaard, hoeft die aanpassing bij een volgende onafhankelijke modelaanroep niet beschikbaar te zijn. Dat onderscheid is fundamenteel.

### Drie niveaus van nieuw leren en onthouden

Neem een verzonnen feit dat het model niet in zijn training heeft kunnen zien: “In ons project heet testomgeving X vanaf nu Linde-47.” Nu kan het model het feit lezen en toepassen. De vraag is wat er bij een nieuwe sessie gebeurt wanneer die mededeling niet meer in de gewone context staat.

::LlmVisual{visual="visual-21"}
::

Extern geheugen is een bijzonder praktische vorm van langdurige systeemadaptatie. Een agent kan niet alleen losse feiten bewaren, maar ook een succesvol werkrecept, een gemaakte fout of een checklist. Bij een volgende taak kan hij die ervaring opnieuw gebruiken. Dit hoeft de oorspronkelijke gewichten niet te veranderen. Het is daarom preciezer om te zeggen dat het *systeem* door ervaring leert dan dat het basismodel zelf opnieuw is getraind.

### Wat verandert er in de nieuwe generatie?

Er zijn ontwikkelingen die de klassieke grens tussen training en inference minder scherp maken. Test-time training is een onderzoeksrichting waarin modellen of onderdelen ervan zich tijdens het gebruik aanpassen. Onderzoekers lieten in 2024 bijvoorbeeld zien dat een taalmodel tijdens inference met opgehaalde relevante teksten kan worden bijgetraind. Andere architecturen gebruiken trainbare interne toestanden die zich tijdens het verwerken van een reeks aanpassen. [35,36]

::LlmVisual{visual="visual-22"}
::

### Het lastige probleem: leren wat relevant is en behouden wat goed werkt

Bij permanent bijtrainen kan een nieuwe gewichtsaanpassing bestaande kennis of vaardigheden aantasten; dit heet *catastrophic forgetting*. Ook kan een model een recent onjuist gegeven leren, ongewenst gedrag versterken of een verbetering slechts in één formulering reproduceren. Het is niet genoeg dat een model vlak na een update een nieuw feit kan herhalen. Om werkelijk duurzaam leren te beoordelen moeten we testen of het de kennis later nog heeft, in nieuwe contexten kan toepassen en niet onbedoeld andere vermogens verliest. Een onderzoek uit oktober 2026 naar test-time modelupdates benadrukt precies die afzonderlijke evaluaties. [41]

**Van een bevroren naar een lerend systeem.** De grens tussen training en gebruik begint in onderzoek te verschuiven. AI-systemen kunnen nieuwe ervaringen bewaren; sommige experimentele modellen kunnen ook interne toestanden of trainbare parameters veranderen. Maar dat betekent niet dat iedere huidige LLM zichzelf tijdens elk gesprek automatisch, betrouwbaar of onbeperkt blijft ontwikkelen. Juist de vraag hoe we zulke veranderingen kunnen beheersen en verifiëren is een belangrijk onderzoeksgebied. In [*Voorbij patroonherkenning*](/artikelen/voorbij-patroonherkenning-georganiseerde-adaptatie) werk ik een breder raamwerk uit waarin stabiele kennis, tijdelijke werktoestand, aandacht en adaptatie verschillende functies vervullen.

## 8. Het digitale lichaam: zintuigen, geheugen en gereedschappen

*[Kapstok: Zintuigen · geheugen · handen](#fig-kapstok) — Welke functies buiten het kale model bestaan en hoe ze worden verbonden.*

We hebben tot nu toe vooral binnen het brein gekeken: hoe de transformer leert, rekent, schrijft en redeneert. Nu keren we terug naar de andere delen van de [kapstok](#fig-kapstok). Een intelligente assistent heeft toegang tot informatie, instrumenten, uitvoeringssoftware en controlemechanismen nodig om buiten dat brein werkelijk iets te bereiken.

### De onderdelen technisch uitgewerkt

| Menselijke vergelijking | AI-component | Wat voert die uit? |
| --- | --- | --- |
| Ogen en oren | Invoer, sensoren en encoders | Verzamelen tekst, beeld, geluid of andere signalen; zetten ze om naar representaties die het model kan verwerken. |
| Brein | LLM / multimodaal model | Verwerkt representaties, genereert taal, kan concepten combineren en strategieën leren. |
| Werkgeheugen | Context, activaties, KV-cache | Houdt informatie beschikbaar voor de huidige taak. De context en cache hebben verschillende technische functies. |
| Notitieboek en bibliotheek | Extern geheugen en retrieval | Bewaart of zoekt nieuwe kennis, conversaties, voorkeuren en documenten; levert geselecteerde informatie aan het model. |
| Handen en instrumenten | Tool-executor / API's | Voert berekeningen, zoekopdrachten en geautoriseerde handelingen werkelijk uit. |
| Regie van een taak | Orchestration / agent-runtime | Beheert doel, stappen, context, wachttijden, herstel, budget en stopvoorwaarden; kan modelbeslissingen gebruiken. |
| Afspraken en toezicht | Autorisaties, beleid en verificatie | Begrenzen welke informatie en handelingen beschikbaar zijn; controleren uitkomsten, registreren acties en vragen zo nodig goedkeuring. |
| Verantwoordelijkheid | Mensen en organisaties | Stellen doelen, normen en verantwoordelijkheden vast, organiseren toezicht en maken beslissingen controleerbaar. |

### Zintuigen: hoe krijgt het model informatie uit de wereld?

Een tekst-LLM ontvangt tokenreeksen; het heeft zelf geen camera, microfoon of netwerkverbinding. Een applicatie kan waarnemingen aanleveren, bijvoorbeeld een camerabeeld via een vision encoder, audio via een spraakherkenner of audio-encoder, en actuele temperatuurmetingen via een sensor-API. Multimodale modellen kunnen beeld en geluid ook rechtstreeks via geïntegreerde geleerde modelcomponenten verwerken. Een aparte teksttranscriptie is dus niet altijd nodig. De fysieke sensor en de aanlevering van de data blijven evenwel systeemonderdelen. [16]

Ook een zoekmachine kan in deze metafoor een digitaal zintuig zijn: zij maakt informatie waarneembaar die het neurale netwerk nog niet had. Een kaal model weet niet automatisch wat er op dit moment gebeurt, hoe laat het is, welke bestanden op een apparaat staan of wat er in een database gewijzigd is. Die omstandigheden moeten aan het model worden meegedeeld door de applicatie of opgehaald via een toegestaan hulpmiddel.

Hoe gaat zoeken op internet in zijn werk? Stel dat je een agent vraagt wat het nieuws van vandaag over een bepaald onderwerp is. Het model kan herkennen dat de vraag actuele informatie vereist, zoektermen formuleren en aan de regie vragen om die zoekopdrachten uit te voeren. Een zoekdienst zoekt bijvoorbeeld in een index van webpagina’s en retourneert titels, tekstfragmenten, links en soms publicatiedata. Uit die kandidaten kan het model relevante bronnen selecteren en de regie vragen de pagina’s daadwerkelijk op te halen. Een zoekresultaat is nog niet hetzelfde als de oorspronkelijke publicatie: de zoekindex kan verouderd zijn en niet elke pagina is toegankelijk.

De opgehaalde pagina’s bevatten vaak veel meer tekst dan voor de vraag relevant is. Een uitvoeringsomgeving kan de tekst van navigatie en opmaak ontdoen, in kleinere stukken verdelen, passages zoeken of een gespecialiseerd model of agent vragen om de relevante feiten samen te vatten. Bij voorkeur blijven de vindplaatsen en bronnen aan die resultaten gekoppeld. De primaire agent krijgt vervolgens de relevante tekst, samenvattingen en brongegevens terug. Het model kan de bronnen vergelijken, verschillen signaleren en zo nodig nieuwe zoekopdrachten voorstellen. Zo ontstaat een herhaalde cyclus van zoeken, waarnemen en verwerken, in plaats van één antwoord uit de modelgewichten. [17,32,33]

Dat maakt het ook duidelijk waarom toegang tot internet op zichzelf geen garantie biedt voor feitelijke juistheid. De bronnen kunnen onbetrouwbaar zijn, een passage kan verkeerd zijn geselecteerd en een samenvatting kan informatie verliezen. Het systeem moet daarom, afhankelijk van de vraag, oorspronkelijke bronnen controleren, datums onderscheiden en duidelijk maken wat het wel en niet heeft kunnen verifiëren. In de kennis van het getrainde brein is ondertussen niets noodzakelijk veranderd: de gevonden informatie wordt onderdeel van de context van deze taak. In [*Wie beheert de kennislaag van AI?*](/artikelen/wie-bezit-de-kennislaag-van-ai) ga ik verder in op de infrastructuur die zulke kennis toegankelijk maakt en op het belang van herkomst, onafhankelijkheid en vervangbaarheid van informatiebronnen.

### Geheugen: waarom onthoudt een AI-assistent mij soms wel en soms niet?

In de modelgewichten vinden we geleerd langetermijnkennis en berekeningsmechanismen, maar normaal gebruik schrijft geen nieuwe herinneringen rechtstreeks in die gewichten. De actuele context en activaties zijn tijdelijk. Een applicatie kan daarnaast informatie expliciet bewaren en op een later moment terughalen, bijvoorbeeld een gebruikersvoorkeur, een document of een openstaande taak. De applicatie selecteert wat relevant is en levert het opnieuw aan. Retrieval-augmented generation (RAG) is een belangrijke variant van zulk extern geheugen, waarbij relevante stukken tekst of andere informatie worden opgehaald voor een modelaanroep. [17]

Een AI die een eerder gesprek lijkt te onthouden, hoeft dus niet persoonlijk bijgeleerd te hebben in zijn neurale gewichten. Het kan zijn dat de applicatie een herinnering heeft opgeslagen, teruggevonden en aan het model aangeboden. Dit is een belangrijk verschil tussen leren, tijdelijke verwerking en persistent applicatiegeheugen.

### Handen en gereedschap: hoe wordt een gedachte een actie?

Een model kan in plaats van alleen gewone tekst ook een gestructureerd verzoek om een toolaanroep genereren. De applicatie beschrijft welke hulpmiddelen beschikbaar zijn, welke parameters ze aanvaarden en welke resultaten verwacht worden. Het model kan door training leren wanneer een hulpmiddel nuttig is en welke argumenten passend zijn. Een aparte executor valideert het verzoek, controleert rechten en voert de betreffende functie uit. Het resultaat wordt als nieuwe invoer aan de volgende modelberekening aangeboden. Toolformer en ReAct zijn vroege onderzoeksvoorbeelden van combinaties van taalmodel en externe hulpmiddelen. [32,33]

Daarmee ligt een wezenlijk verschil tussen *weten hoe je iets kunt doen* en *het daadwerkelijk doen*. Een taalmodel dat een agenda-uitnodiging kan formuleren, heeft die niet automatisch verzonden. Een model dat een bestandsnaam noemt, heeft het bestand niet noodzakelijk geopend. Een toolresultaat kan wél aantonen dat de uitvoerende applicatie de handeling heeft geprobeerd of succesvol heeft verricht, mits dat resultaat betrouwbaar is.

::LlmVisual{visual="visual-23"}
::

### Regie: het lichaam bedienen

De software die het model aanroept, waarnemingen aanbiedt en instrumenten uitvoert, vormt de regie. Een agent maakt van deze functies een taakuitvoerder die meermaals kan waarnemen, beslissen en handelen. Hoe de agent, harness, tools en andere agents zich precies tot elkaar verhouden, behandelen we in [het volgende hoofdstuk](#_9-agents-harnesses-en-samenwerking).

### Verantwoordelijkheden: intelligentie is niet hetzelfde als bevoegdheid

Het model kan geleerd hebben om instructies te volgen, risico's te signaleren, veiligheidspatronen toe te passen en fouten te herkennen. Dat is belangrijk, maar het is geen betrouwbare vervanging voor systeemcontroles. De applicatie kan toegang beperken met authenticatie en autorisatie, acties toetsen aan expliciete regels, resultaten onafhankelijk verifiëren, logs bijhouden en bij belangrijke beslissingen menselijke goedkeuring vereisen. Het ontwerp hoort onderscheid te maken tussen wat een model kan voorstellen, wat het systeem technisch kan uitvoeren en wat voor deze taak werkelijk is toegestaan.

Een model kan dus een operationele taak toegewezen krijgen, maar het draagt niet uit zichzelf het maatschappelijke of organisatorische mandaat van een mens. Mensen en organisaties moeten doel, toezicht, beslissingsbevoegdheid en escalatie vastleggen. Dit sluit aan bij risicomanagementkaders zoals het AI Risk Management Framework van NIST, waarin governance en expliciete rollen centraal staan. [34] In [*Voorbij guardrails*](/artikelen/voorbij-guardrails-veilig-lerende-ai-agents) onderzoek ik hoe we vermogen, nut en autorisatie ook bij lerende agents architecturaal van elkaar kunnen scheiden.

### AI laten ontwerpen zonder het zelf aan de knoppen te zetten

Er is nog een andere manier om de intelligentie van een taalmodel te benutten. In plaats van het model iedere keer opnieuw een beslissing te laten nemen, kunnen we het inzetten om de software te ontwerpen en te bouwen die deze taak uitvoert. Die software kunnen we zo opzetten dat zij deterministisch is: bij dezelfde invoer, dezelfde relevante toestand en dezelfde programmaversie volgt dezelfde uitkomst. Mensen kunnen vooraf vastleggen wat de software moet doen, en AI kan helpen om de regels uit te werken, code te schrijven en tests te ontwikkelen.

Denk aan een systeem dat pas een betaling mag uitvoeren als de vereiste goedkeuringen aanwezig zijn. Een taalmodel kan helpen het controlemechanisme te ontwerpen en te programmeren. Mensen en eventueel andere AI-agents kunnen de specificatie, de code, de testgevallen en afwijkende situaties beoordelen. Na goedkeuring kan het gewone programma tijdens de uitvoering controleren of aan de vastgelegde voorwaarden is voldaan. Er is geen taalmodel nodig dat op dat moment naar eigen inzicht beslist of een uitzondering gerechtvaardigd is. Onvoorziene of onduidelijke situaties kunnen aan een bevoegde persoon worden voorgelegd.

Dat onderscheid tussen de ontwikkelfase en de uitvoering is vooral wezenlijk bij kritische systemen. Zonder een LLM in het kritische beslispad hoef je daar niet afhankelijk te zijn van wisselende antwoorden of moeilijk te doorgronden neurale berekeningen. De expliciete regels, programmaversies, tests en geregistreerde beslissingen maken controle en audit mogelijk. Deterministische software is niet automatisch correct of veilig: fouten in de regels, implementatie, gegevens of toegangsbeveiliging blijven mogelijk, en ook AI die code controleert kan fouten missen. Het voordeel is dat het gedrag veel beter vooraf te toetsen en achteraf te reconstrueren is, mits de software daarvoor is ontworpen. De intelligentie van AI kan dus bijdragen aan een betrouwbaar systeem zonder dat diezelfde AI tijdens de uitvoering de beslissingsbevoegdheid krijgt. Een bijkomend gevolg is dat bij herhaald werk veel minder modelberekeningen nodig kunnen zijn. Dat onderscheid tussen kostbare intelligentie tijdens ontwikkeling en efficiënte uitvoering behandel ik ook in [*Een AI-zeepbel — of een zeepbel in AI-infrastructuur?*](/artikelen/ai-zeepbel-of-infrastructuurzeepbel).

Dit biedt ook een aangrijpingspunt voor wetgeving. Een relevante vraag is niet alleen óf AI ergens is gebruikt, maar vooral welke beslissingsbevoegdheid een AI-systeem tijdens de uitvoering heeft. Naarmate beslissingen ingrijpender zijn en gevolgen moeilijker ongedaan te maken, is er meer reden om aantoonbare controleerbaarheid, onafhankelijke toetsing en duidelijke verantwoordelijkheid te eisen. Waar expliciete regels volstaan, kan het verstandig zijn het nemen van kritische beslissingen aan controleerbare software over te laten. Niet elke complexe beslissing laat zich echter in vaste regels vangen. Het doel van zulke eisen zou moeten zijn dat de risico's beheersbaar zijn en verantwoordelijkheden duidelijk, niet dat één technische oplossing voor alle situaties wordt voorgeschreven.

**De waarde van deze metafoor:** meer kennis in het brein is niet hetzelfde als betere zintuigen, sterker gereedschap of meer bevoegdheid. Betere tools maken een model niet vanzelf betrouwbaarder, en meer autonomie maakt een systeem niet vanzelf verantwoordelijk. De kwaliteit van AI hangt af van zowel het model als de architectuur, de besturing en de menselijke keuzes eromheen.

::LlmVisual{visual="visual-24"}
::

## 9. Agents, harnesses en samenwerking

*[Kapstok: regie · digitaal lichaam · team](#fig-kapstok) — Hoe één brein een taak kan uitvoeren, en hoe meerdere taakuitvoerders samenwerken.*

Een brein kan een beslissing formuleren; de AI-assistent kan zo'n beslissing vervolgens uitvoeren wanneer de applicatie de nodige functies beschikbaar stelt. Een agent gaat nog een stap verder: hij heeft een opdracht waarop hij over meerdere stappen mag voortbouwen. De harness zorgt dat die stappen daadwerkelijk kunnen worden uitgevoerd en gecontroleerd.

### Wat is precies een agent?

De term agent duidt meestal een taakgerichte configuratie aan, niet een afzonderlijk type neuraal netwerk. Een agent bestaat functioneel uit een model (het brein), instructies over zijn rol en doel, beschikbare hulpmiddelen en een toestand die bij de taak hoort. De uitvoering bestaat doorgaans uit een herhaalde cyclus: ontvangen of ophalen van informatie, het kiezen van een volgende stap, uitvoeren via een tool en verwerken van het resultaat. Het model kan binnen grenzen zelf beslissen hoe het de taak aanpakt. In concrete frameworks kan de definitie van een agent beperkt zijn tot model plus configuratie, terwijl een aparte runner het uitvoert. [42]

::LlmVisual{visual="visual-25"}
::

Niet ieder programma dat een LLM gebruikt is automatisch een agent. Een eenvoudige vraag-antwoordtoepassing kan één modelaanroep doen zonder verdere acties. In een vaste workflow bepaalt software vooraf welke stappen worden uitgevoerd; een agent krijgt meer ruimte om zelf de volgende stap te kiezen. In de praktijk bestaan hybride vormen: vaste regels organiseren kritieke stappen en een LLM beslist over meer open problemen.

### Wat is een harness?

De harness is de uitvoeringssoftware rondom een taalmodel of agent. Gebruik de vergelijking met het digitale lichaam: de harness zorgt voor de aansluiting van het brein op zijn digitale zintuigen, geheugen, instrumenten en besturing. In een programmeeragent kan de harness bijvoorbeeld bestanden beschikbaar maken, code laten uitvoeren in een afgeschermde omgeving, testresultaten teruggeven, context comprimeren en voortgang opslaan. De term wordt niet uniform gebruikt: sommige leveranciers spreken ook van runtime, runner, agent framework of orchestration, waarbij de grenzen overlappen. [44]

::LlmVisual{visual="visual-26"}
::

| Functie van de harness | Voorbeelden |
| --- | --- |
| Model en context aansturen | Prompts en agentinstructies samenstellen, relevante data selecteren, tokenbudget en modelaanroepen organiseren. |
| Digitale zintuigen en handen aansluiten | Toolcatalogus, functieparameters, connectoren, API-aanroepen, code-uitvoering en foutmeldingen terugvoeren. |
| Werkgeheugen en continuïteit | Conversaties en taakresultaten bewaren, samenvattingen maken, bestanden en checkpoints beschikbaar stellen. |
| Veiligheid en verificatie | Autorisaties en sandbox afdwingen of uitwisselen met aparte diensten, output controleren, tests en menselijk akkoord organiseren. |
| Uitvoeringsregie | Agentloop, stopcriteria, budget, herstel na fouten, eventuele planning of taakdelegatie. |
| Waarneembaarheid | Uitgevoerde toolaanroepen, besluiten en resultaten loggen; evaluaties op systeemniveau mogelijk maken. |

Dit verklaart waarom hetzelfde model in twee verschillende programma's heel verschillend kan functioneren. Met een terminal, testbestanden en actuele foutmeldingen kan een agent een softwareprobleem oplossen dat hetzelfde model in puur tekstuele chat niet zelfstandig kan verifiëren. Een goed ontworpen harness is niet alleen een technisch omhulsel; hij maakt relevante informatie toegankelijk, sluit de juiste hulpmiddelen aan en organiseert betrouwbare terugkoppeling. Een krachtig model zonder passende context of verificatiemiddelen kan betekenisvolle beperkingen houden.

De kwaliteit van die omgeving is inmiddels een apart engineeringvraagstuk. OpenAI beschreef in februari 2026 hoe ontwikkelaars bij Codex onder andere repo-structuur, documentatie, standaarden, tools en feedbacklussen inrichten om agenten effectief te laten werken. Anthropic beschreef eerder hoe checkpoints en werknotities agenten laten doorwerken over verse contexten. Dit zijn praktische voorbeelden van verbetering van het agentsysteem zonder dat men noodzakelijkerwijs de modelgewichten wijzigt. [45,44]

**Verantwoordelijkheid hoort niet alleen in de prompt.** Een instructie in het model kan veilig handelen bevorderen, maar daadwerkelijke rechten, beperkingen en controles moeten ook op het niveau van het uitvoerende systeem worden georganiseerd. Een harness kan zulke grenzen afdwingen of de daarvoor verantwoordelijke externe diensten aanspreken. De organisatie blijft verantwoordelijk voor het gekozen mandaat, de systeeminrichting en het toezicht.

### Ontdek hoe een agent een taak uitvoert

In het volgende interactieve model kun je acht verschillende opdrachten stap voor stap doorlopen. Kijk hoe het model een volgende stap bedenkt, hoe de uitvoeringssoftware die stap organiseert, welke informatie gereedschappen of andere modellen teruggeven en waar de mens toestemming moet geven. Kies ook het afwijkende verloop om te zien wat er gebeurt als een benodigde mogelijkheid ontbreekt. De pijlen tonen de overdracht tussen systeemonderdelen; de voorbeelden zijn schematisch en geen werkelijke registratie van interne modelberekeningen.

:::ModelDisclosure{title="Van vraag naar resultaat: wie doet wat?" description="Kies een opdracht en volg hoe brein, regie, gereedschap en andere onderdelen samenwerken." locale="nl"}
::LlmAgentWorkflowExplorer
::
:::

### Hoe werken meerdere agents samen?

Als één agent een digitale taakuitvoerder is, kun je een multi-agentsysteem vergelijken met een team. Een taak kan worden verdeeld over verschillende rollen: bijvoorbeeld een onderzoeker, ontwikkelaar en reviewer. De agents kunnen allemaal hetzelfde onderliggende LLM gebruiken of verschillende modellen met andere kwaliteiten. Iedere agent kan eigen instructies, context, toegang tot hulpmiddelen en beperkingen krijgen. Zij delen niet automatisch elkaars interne activaties of herinneringen.

::LlmVisual{visual="visual-27"}
::

### Verschillende samenwerkingsvormen

::LlmVisual{visual="visual-28"}
::

Een SDK of runtime kan deze patronen met vaste code organiseren, de modeluitvoer gebruiken om de route te kiezen, of beide combineren. Bij agents als tools behoudt bijvoorbeeld een manager de regie en vraagt een specialist om een begrensde bijdrage. Bij een handoff gaat de actieve taakuitvoering over naar een andere agent. Producten kunnen deze begrippen anders concretiseren. [43]

De samenwerking ontstaat niet doordat interne hersencellen van de ene agent rechtstreeks met de andere verbonden zijn. Een agent ziet alleen wat de harness aan zijn modelcontext aanbiedt. Hij kan bijvoorbeeld de uitkomst van een andere agent in een bericht ontvangen, een gezamenlijk document lezen, of een tool aanroepen die een specialist uitvoert. Daardoor is goede overdracht van resultaten, bronverwijzingen, aannames, beslissingen en openstaande vragen essentieel.

::LlmVisual{visual="visual-29"}
::

De analogie met een team verklaart waarom meerdere agents niet automatisch een beter antwoord geven. Zij kunnen te veel tijd kwijt zijn aan dubbel werk, elkaars onjuiste aannames overnemen of inconsistent in dezelfde bestanden werken. Een team met goed afgebakende rollen, taakinterfaces en tests kan sterk zijn; onvoldoende coördinatie kan juist leiden tot meer fouten. De passende architectuur hangt af van de taak, niet alleen van het aantal agents.

### Wat weten we uit recent onderzoek?

::LlmVisual{visual="visual-30"}
::

**Van brein naar team.** De vooruitgang in AI komt zowel uit sterkere individuele modellen als uit systemen die deze modellen betere gegevens, instrumenten, geheugen, taakregie en samenwerking aanbieden. Resultaten van agentbenchmarks kunnen daarom niet zonder meer worden toegeschreven aan het LLM alleen. De opbouw, grenzen, kosten en bewijskwaliteit van de volledige uitvoering zijn minstens zo belangrijk.

## 10. Wat begrijpen we wel en wat nog niet?

*[Kapstok: Brein · systeem](#fig-kapstok) — Welke beperkingen aan het model liggen en welke bij de inrichting van het systeem.*

Een modern LLM kan heel overtuigend een fout antwoord formuleren. Taalmodellering optimaliseert waarschijnlijkheid en aanvullende training optimaliseert specifieke doelen, maar noch plausibiliteit, noch een hoge tokenkans is hetzelfde als feitelijke waarheid. Het model kan relevante gegevens missen, verkeerde verbanden leggen, trainingsdata reproduceren of fouten in zijn eigen tussenresultaten niet herkennen. Onderzoek suggereert bovendien dat evaluaties die een gok meer belonen dan onthouding de prikkel tot hallucineren kunnen versterken. [18]

We kunnen het functiemechanisme van de transformer grotendeels wiskundig beschrijven, maar de precieze functie van iedere geleerde parameter en ieder computationeel circuit is niet volledig begrepen. Dit is het vakgebied van mechanistic interpretability. In tegenstelling tot het uitsluitend testen van het antwoord proberen onderzoekers interne activaties te lezen, te voorspellen en te manipuleren.

::LlmVisual{visual="visual-31"}
::

In 2025 vond Anthropic bijvoorbeeld aanwijzingen dat een model een eindrijm al kan representeren voordat het de regel produceert, en bij eenvoudige optelsommen parallelle interne berekeningen gebruikt. Dergelijke experimenten geven meer informatie dan alleen een correcte geschreven uitleg. Ook die uitleg kan namelijk achteraf een plausibele redeneerroute beschrijven die niet exact overeenkomt met de werkelijk gebruikte interne berekening. [19]

**Belangrijk:** Het feit dat een netwerk een concept intern kan representeren, een berekening kan uitvoeren of een route kan plannen, bewijst niet dat het een menselijk bewustzijn, subjectieve ervaring of universeel begrip heeft. Functionele eigenschappen en filosofische claims over ervaring zijn verschillende vragen. In [*Een theorie van het bewustzijn*](/artikelen/een-theorie-van-het-bewustzijn) ontwikkel ik vanuit een andere invalshoek een functionele hypothese over bewustzijn, waarin integratie en arbitrage bij nieuwe of conflicterende situaties centraal staan.

## 11. Een korte geschiedenis van de LLM

*[Kapstok: Ontwikkeling](#fig-kapstok) — Een tijdlijn van het brein en de technieken eromheen.*

De ontwikkelingen bouwen op elkaar voort. Moderne redeneermodellen vervangen het autoregressieve principe niet noodzakelijk; ze voegen nieuwe schaal, trainingsdoelen, computationele middelen en organisatorische mechanismen toe.

::LlmVisual{visual="visual-32"}
::

## 12. Actuele stand van zaken — december 2026

*[Kapstok: Ontwikkeling](#fig-kapstok) — Recente ontwikkelingen per computationeel en systemisch niveau.*

Onderzoek uit de laatste zes maanden richt zich niet alleen op betere prestaties, maar ook op het begrijpen en ontwikkelen van interne computationele processen en de omgeving waarin modellen werken. De onderstaande bevindingen illustreren de stand van zaken, niet een uitputtende inventaris van ieder uitgebracht model.

### Een interne cognitieve werkruimte

*6 juli 2026 · Mechanistische interpretatie*

Experimenteel onderzoek Anthropic onderzocht representaties in het netwerk die beschikbaar zijn voor verdere berekeningen én in principe verwoord kunnen worden: de J-space. In de rekenopgave hieronder konden onderzoekers in Claude intern de opeenvolgende uitkomsten terugvinden. Door in Sonnet 4.5 de representatie van verdubbelen te vervangen door verdrievoudigen veranderde de uiteindelijke uitkomst, terwijl de oorspronkelijke vraag niet werd gewijzigd. [22]

::LlmVisual{visual="visual-33"}
::

Bij vijftig vragen met twee gevolgtrekkingen leidden vergelijkbare interne conceptvervangingen bij Claude Haiku 4.5 in 54% en bij Sonnet 4.5 en Opus 4.5 in 70% van de gevallen tot het bedoelde alternatieve topantwoord. Onderdrukking van delen van de J-space verminderde in sommige gevallen complexe redeneerprestaties sterker dan eenvoudige taalverwerking. Dat wijst op functionele specialisatie binnen deze modellen, niet op aangetoond bewustzijn. Het onderzoek is door de modelontwikkelaar gepubliceerd. [22]

### Redeneertraining kan interne dynamiek reorganiseren

*20 juli 2026 · Post-training*

Preprint Onderzoekers vergeleken basismodellen en redeneergetrainde modellen tussen 1,5 en 32 miljard parameters. Ze vonden verschillend georganiseerde latente toestanden die samenhangen met stadia van redeneren. Het overbrengen van bepaalde dynamieken naar basismodellen hielp op moeilijke taken. Deze resultaten ondersteunen een intern effect van redeneertraining, maar de gekozen methode en taken begrenzen de generaliseerbaarheid. [23]

### Miljarden actieve parameters binnen een biljoen

*Oktober–november 2026 · Architectuur*

Modeldocumentatie Mistral Large 4 werd op 6 oktober geïntroduceerd als multimodaal MoE-model met ongeveer één biljoen parameters, waarvan circa 52 miljard per tokenberekening actief zijn. Dit illustreert waarom een parameter-aantal alleen niet de volledige hoeveelheid berekening per token vertelt. Het technische rapport beschrijft ook attentionvarianten met vergelijkbare taalmodelleerverliesfunctie maar uiteenlopende prestaties op software-engineeringtaken. [24,26]

::LlmVisual{visual="visual-34"}
::

### Extra berekeningen in de latente ruimte

*Oktober–november 2026 · Onderzoeksarchitecturen*

Preprints Een looped-transformerbenadering gebruikt een compacte numerieke werkruimte die in meerdere iteraties wordt verfijnd voordat het antwoord verschijnt. Een tweede voorstel, Latent Lattice, voegt toestanden toe die over opeenvolgende tokenberekeningen blijven bestaan. Tegelijkertijd laat kritisch onderzoek zien dat een uitleesbare tussenrepresentatie niet automatisch de causale afhankelijkheid van het antwoord bewijst. De architecturen zijn veelbelovend maar experimenteel; ze mogen niet aan een gesloten commercieel model worden toegeschreven zonder openbare documentatie. [14,15,27]

### Rekencapaciteit afstemmen op de complexiteit van de vraag

*November–december 2026 · Frontier reasoning*

Modeldocumentatie OpenAI beschrijft in de system cards dat GPT-6.2 en GPT-6.3 via reinforcement learning zijn getraind om redeneerstrategieën te verfijnen; de API van GPT-6.3 Astra (11 december 2026) biedt verschillende niveaus van redeneerinspanning. De documentatie beschrijft daarmee training en gedrag, maar onthult niet de volledige interne netwerkarchitectuur, het aantal lagen of de exacte gewichtsstructuur. [28,25,29]

Naast de nieuwere modelarchitecturen ontwikkelen ook de omgevingen zich. In december 2026 werd in voorlopig onderzoek aangetoond dat de keuze voor een harness bij hetzelfde model het gemeten veiligheidsgedrag kan veranderen. De ontwikkeling van het complete AI-systeem verdient daarom een eigen plaats naast de ontwikkeling van het neurale netwerk. Zie ook [sectie 9](#_9-agents-harnesses-en-samenwerking) en [sectie 7](#_7-geheugen-en-leren-wat-verandert-er-na-de-opleiding) over agents en blijvend leren. [49]

**Wat verandert er fundamenteel?** De vooruitgang komt niet uitsluitend van grotere modellen of meer data. We zien eveneens betere routering, langere of anders georganiseerde context, vernieuwde trainingsdoelen, meer computationele inspanning per probleem en een groeiend vermogen om interne mechanismen te onderzoeken. Geen van deze factoren vormt op zichzelf een garantie voor betrouwbaarheid.

## De meest accurate samenvatting

Een LLM is een groot geleerd computationeel systeem, doorgaans gebaseerd op een transformer of een verwante architectuur. Het verwerkt tokens via contextafhankelijke vectoren en vele geleerde bewerkingen. Het is tegelijk een probabilistisch taalmodel, een verzameling gedistribueerde representaties en een mechanisme dat onder bepaalde omstandigheden betekenisvolle berekeningen kan uitvoeren.

## De uitvoer is niet de hele verklaring.

Een model kan token voor token een antwoord produceren terwijl binnen de berekening concepten worden gecombineerd, tussenresultaten ontstaan en computationele strategieën worden benut. De huidige stand van onderzoek levert daarvoor steeds concreter, soms causaal bewijs.

**Het is wetenschappelijk correct om te zeggen dat veel LLM's volgende tokens voorspellen. Het is wetenschappelijk onvolledig om daaruit te concluderen dat ze intern niets anders doen.** Redeneervermogen, betrouwbaarheid, generaliseerbaarheid en de exacte geleerde mechanismen blijven actieve onderzoeksvragen.

## Begrippenlijst

**Token** — Een discrete codeereenheid, bijvoorbeeld een woorddeel of leesteken.

**Embedding** — Numerieke vector die een token of ander element representeert.

**Parameter** — Trainbaar getal dat mede bepaalt hoe een netwerk rekent.

**Activatie** — Tijdelijke uitkomst van een neurale berekening.

**Attention head** — Onderdeel dat contextinformatie selecteert en combineert.

**MLP / FFN** — Niet-lineair feed-forward subnetwerk.

**Residual connection** — Doorgang waarmee een bestaande representatie aan nieuwe berekeningen wordt toegevoegd.

**Logit** — Ongenormaliseerde score voor een mogelijke uitvoer.

**Softmax** — Omzetting van scores naar een genormaliseerde kansverdeling.

**Pretraining** — Grootschalige basistraining van het model.

**Inference** — Gebruik van getrainde modelgewichten voor een nieuwe invoer.

**KV-cache** — Opgeslagen keys en values van eerdere posities om herberekening te voorkomen.

**MoE** — Selectieve samenwerking van subnetwerken binnen een groter model.

**Test-time compute** — Extra computationele inspanning tijdens het oplossen van een taak.

**Latente representatie** — Interne numerieke toestand; niet noodzakelijk een woord of zin.

**Mechanistic interpretability** — Onderzoek naar interne computationele mechanismen en hun causale rol.

**Harness** — De uitvoering rondom een model of agent: context, tools, toestand, controles en feedback, afhankelijk van implementatie.

**Agent** — Een geconfigureerde taakuitvoerder die een model gebruikt en in een uitvoeringscontext stappen kan kiezen.

**Orchestration** — Regie over de volgorde, taakverdeling en overdracht tussen modelaanroepen, tools en agents.

**Handoff** — Overdracht van de actieve taakuitvoering aan een andere agent.

**Continual learning** — Nieuwe kennis of vaardigheden verwerven en behouden tijdens opeenvolgende leerervaringen.

**RAG** — Relevante externe informatie ophalen en aan een modelcontext toevoegen.

## Versies en actualiteit

**Versie 1.4 · 31 december 2026**

Het referentieartikel maakt onderscheid tussen de hechter gevestigde technische basis, de historische tijdlijn en ten tijde van deze versie recente resultaten. Nieuwe inzichten worden gecontroleerd aan de hand van primaire bronnen, waar mogelijk onafhankelijke evaluaties, en waar nodig expliciete aanduiding van preprints en leveranciersclaims. De datum van de actuele sectie wordt bijgewerkt bij iedere inhoudelijke literatuurcontrole.

- 1.4 – de brein-en-lichaammetafoor vormt de kapstok; herschikte hoofdstukken, uitleg van agents, harnesses en samenwerkingspatronen met recente onderzoeksresultaten.
- 1.3 – expliciete scheiding van opgeleide, bevroren modelgewichten en doorleren; contextleren, extern geheugen, test-time-aanpassing en recente onderzoeken naar duurzaam continueel leren.
- 1.2 – functionele breinmetafoor, zintuigen, geheugen, tools, agentregie en verantwoordelijkheid; concreet voorbeeld van een geautoriseerde agenda-actie.
- 1.1 – concrete inhoudelijke voorbeelden van transformerblokken, een interactief attention/MLP-rekenmodel en twee experimenteel onderbouwde voorbeelden.
- 1.0 – basisarchitectuur, training, inference, redeneermechanismen, systeemgrenzen en actuele onderzoeksstand.

## Referenties

De bronnen ondersteunen de technische achtergrond en de actuele bevindingen. Dit is een gerichte literatuurselectie; de publicatiedatum, bewijssoort en toepassingsgrenzen staan bij de recente claims.

1. Vaswani et al. (2017). [Attention Is All You Need.](https://arxiv.org/abs/1706.03762) NeurIPS — oorspronkelijke transformerarchitectuur, attention en feed-forward netwerken.
2. Kudo & Richardson (2018). [SentencePiece.](https://aclanthology.org/D18-2012/) EMNLP — subword-tokenisatie.
3. Su et al. (2021). [RoFormer: Enhanced Transformer with Rotary Position Embedding.](https://arxiv.org/abs/2104.09864) Positionele informatie in attention.
4. Fedus, Zoph & Shazeer (2021/2022). [Switch Transformers.](https://arxiv.org/abs/2101.03961) JMLR — geleerde, sparse expert-routing.
5. Dao et al. (2022). [FlashAttention.](https://arxiv.org/abs/2205.14135) NeurIPS — geheugen-efficiënte exacte attention.
6. Ainslie et al. (2023). [GQA: Training Generalized Multi-Query Transformer Models.](https://arxiv.org/abs/2305.13245) EMNLP — minder key/value-heads bij inference.
7. Bengio et al. (2003). [A Neural Probabilistic Language Model.](https://www.jmlr.org/papers/v3/bengio03a.html) JMLR — neurale taalmodellen en gedistribueerde representaties.
8. Hoffmann et al. (2022). [Training Compute-Optimal Large Language Models.](https://arxiv.org/abs/2203.15556) NeurIPS — verhouding tussen modelomvang, data en rekencapaciteit.
9. Ouyang et al. (2022). [Aligning language models to follow instructions.](https://openai.com/index/instruction-following/) InstructGPT — instructietraining en RLHF.
10. Rafailov et al. (2023). [Direct Preference Optimization.](https://arxiv.org/abs/2305.18290) NeurIPS — directe optimalisatie van voorkeuren.
11. DeepSeek-AI (2025). [DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning.](https://www.nature.com/articles/s41586-025-09422-z) Nature — redeneertraining door beloning van verifieerbare uitkomsten.
12. Li et al. (2023). [Emergent World Representations.](https://arxiv.org/abs/2210.13382) ICLR — interne Othello-bordrepresentatie en causale interventie.
13. Wei et al. (2022). [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models.](https://arxiv.org/abs/2201.11903) NeurIPS — redeneerprompts.
14. Grau García et al. (8 oktober 2026). [From Chain-of-Thought to Loops.](https://arxiv.org/abs/2610.11472) Preprint — iteratieve latente redeneerruimte.
15. Duggal et al. (16 november 2026). [Latent Lattice Language Models.](https://arxiv.org/abs/2611.21608) Preprint — aanvullende toestanden die tussen tokens persisteren.
16. Liu et al. (2023). [Visual Instruction Tuning.](https://arxiv.org/abs/2304.08485) NeurIPS — koppeling van visuele encoder en LLM.
17. Lewis et al. (2020). [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.](https://arxiv.org/abs/2005.11401) NeurIPS — externe kennis ophalen als aanvullende context.
18. OpenAI (2025). [Why language models hallucinate.](https://openai.com/index/why-language-models-hallucinate/) Onderzoek naar beloningsprikkels, gokken en onzekerheid.
19. Anthropic (2025). [Tracing the thoughts of a large language model.](https://www.anthropic.com/research/tracing-thoughts-language-model) Mechanistic interpretability — plannen van rijmwoorden en intern rekenen.
20. Radford et al. (2018). [Improving language understanding with unsupervised learning.](https://openai.com/index/language-unsupervised/) GPT — generatieve pretraining en taakgerichte fine-tuning.
21. Brown et al. (2020). [Language Models are Few-Shot Learners.](https://arxiv.org/abs/2005.14165) NeurIPS — GPT-3 en leren uit voorbeelden in de prompt.
22. Gurnee et al. (6 juli 2026). [Verbalizable Representations Form a Global Workspace in Language Models.](https://transformer-circuits.pub/2026/workspace/index.html) Anthropic — J-space, interne tussenresultaten en causale interventies; met name figuren 15, 24 en 89.
23. Harrasse et al. (20 juli 2026). [Reasoning Fine-Tuning Induces Persistent Latent Policy States.](https://arxiv.org/abs/2607.18532) Preprint — reorganisatie van interne dynamiek door redeneertraining.
24. Mistral (6 oktober 2026). [Introducing Mistral Large 4.](https://mistral.ai/news/mistral-large-4/) Technische mededeling van de modelontwikkelaar — circa 1T parameters, 52B actief.
25. OpenAI (11 december 2026). [GPT-6.3 Astra System Card.](https://deploymentsafety.openai.com/gpt-6-3-astra) Modelontwikkelaar — reinforcement learning en redeneergedrag.
26. Mistral (3 november 2026). [Mistral Large 4 — Technical Report.](https://www.alphaxiv.org/am/abs/2611.mistral-large-4) Technisch rapport — architectuurafwegingen en evaluaties.
27. Qiu et al. (15 oktober 2026). [Does Latent Chain-of-Thought Actually Reason?.](https://arxiv.org/abs/2610.21182) Preprint — causale toetsen van latente tussenstappen.
28. OpenAI (17 november 2026). [GPT-6.2 System Card.](https://deploymentsafety.openai.com/gpt-6-2-astra-sol) Modelontwikkelaar — redeneertraining en evaluaties.
29. OpenAI (december 2026). [GPT-6.3 Astra Model.](https://developers.openai.com/api/docs/models/gpt-6.3-astra) API-documentatie — instelbare redeneerinspanning; geen openbaar architectuurschema.
30. Olsson et al. (2022). [In-context Learning and Induction Heads.](https://arxiv.org/abs/2209.11895) Mechanistisch onderzoek naar samenwerking tussen attention heads; sterk causaal bewijs in kleine attention-only transformers, correlatief bewijs in grotere modellen.
31. Geva et al. (2021). [Transformer Feed-Forward Layers Are Key-Value Memories.](https://aclanthology.org/2021.emnlp-main.446/) EMNLP — analyse van learned patroon-associaties en feed-forward bijdragen aan tokenvoorkeuren.
32. Schick et al. (2023). [Toolformer: Language Models Can Teach Themselves to Use Tools.](https://arxiv.org/abs/2302.04761) NeurIPS — geleerde selectie van externe functies, argumenten en verwerking van toolresultaten.
33. Yao et al. (2022/2023). [ReAct: Synergizing Reasoning and Acting in Language Models.](https://arxiv.org/abs/2210.03629) ICLR — afwisseling van modelredenering, acties en observaties.
34. NIST (2023). [Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) Governance, risicomanagement, toezicht en het vastleggen van rollen en verantwoordelijkheden.
35. Hardt & Sun (2024). [Test-Time Training on Nearest Neighbors for Large Language Models.](https://arxiv.org/abs/2305.18466) ICLR — aanpassing tijdens inference via fine-tuning op opgehaalde voorbeelden.
36. Sun et al. (2024). [Learning to (Learn at Test Time): RNNs with Expressive Hidden States.](https://arxiv.org/abs/2407.04620) Onderzoek — verborgen toestanden met een zelflerende update-regel.
37. Behrouz, Zhong & Mirrokni (2024/2025). [Titans: Learning to Memorize at Test Time.](https://arxiv.org/abs/2501.00663) Onderzoeksarchitectuur — neurale geheugenmodule die test-time context leert vastleggen.
38. Farhat, Desmond & Kyrillidis (2 oktober 2026). [Decoupling Memory from Context: Structured Memory for Token-Efficient Test-Time Continual Learning.](https://arxiv.org/abs/2610.02687) Preprint — extern grafiekgeheugen voor het hergebruiken van strategieën.
39. Mirtaheri et al. (15 november 2026). [Where Should LLM Agents Adapt at Test Time? In Context, in Weights, or Both.](https://arxiv.org/abs/2611.19700) Preprint — vergelijking van contextadaptatie en gewichtsupdates bij agents.
40. Choo et al. (18 december 2026). [Profile, Adapt, Lock: Row-Sparse Fine-Tuning for Continual and Test-Time Adaptation.](https://arxiv.org/abs/2612.30389) Preprint — gerichte fine-tuning van geselecteerde feed-forward rijen.
41. Zhao et al. (26 oktober 2026). [Beyond Update Counts: A Control Map for Evaluating Test-Time Model Updates.](https://arxiv.org/abs/2610.36109) Preprint — onderscheid tussen acquisitie, retentie, generalisatie en behoud van ander gedrag.
42. OpenAI Agents SDK. [Agents.](https://openai.github.io/openai-agents-python/agents/) Actuele technische documentatie — agentconfiguratie, model, tools en runner.
43. OpenAI Agents SDK. [Agent orchestration.](https://openai.github.io/openai-agents-python/multi_agent/) Technische documentatie — manager/specialist, handoffs, agentgestuurde en codegestuurde regie.
44. Anthropic (26 november 2025). [Effective harnesses for long-running agents.](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) Engineeringvoorbeeld — contextbeheer, checkpoints en documentatie tussen uitvoeringssessies.
45. Lopopolo (OpenAI, 11 februari 2026). [Harness engineering: leveraging Codex in an agent-first world.](https://openai.com/index/harness-engineering/) Engineeringvoorbeeld — omgeving, beschikbare capabilities, regels en feedbacklussen.
46. Anthropic (13 juni 2025). [How we built our multi-agent research system.](https://www.anthropic.com/research/multi-agent-research-system) Engineeringvoorbeeld — orchestrator-workerarchitectuur en parallel onderzoek.
47. Kim et al. (2025/2026). [Towards a Science of Scaling Agent Systems.](https://arxiv.org/abs/2512.08296) Onderzoek — 180 configuraties, taakstructuur en coördinatiekosten.
48. Destefanis & Aste (17 augustus 2026). [When Agents Coordinate: Measuring Coordination in Multi-Agent AI Coding.](https://arxiv.org/abs/2608.16801) Preprint — communicatiekosten, gedeelde bestanden en teamstructuur.
49. Menon et al. (6 december 2026). [More Than Just a Model: Evaluating the Effect of Agent Harnesses on Safety.](https://arxiv.org/abs/2612.09954) Preprint — model-harnesscombinatie beïnvloedt gemeten veiligheid.
