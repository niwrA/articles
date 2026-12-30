---
title: Voorbij guardrails
description: "Kan een AI-agent zijn kennis en vaardigheden blijven ontwikkelen zonder dat ook zijn doelen, overtuigingen en bevoegdheden ongemerkt meeveranderen?"
date: 2026-10-09
updated: 2026-12-30
tags: [AI, Agents, Veiligheid, Architectuur]
translationKey: beyond-guardrails
articleRelations:
  - type: builds-on
    article: beyond-pattern-recognition
featuredImage: /images/artikelen/authorized-agents/authorized-agents.webp
featuredImageAlt: Kennisstromen bereiken een redeneerkern, terwijl een afzonderlijke grens voorgestelde handelingen doorlaat of stopt.
featuredImageFocalPoint: 51% 50%
featuredImageMobileFocalPoint: 51% 50%
summary: "Wie een AI-agent laat leren, laat eerdere ervaringen doorwerken in toekomstige besluiten. Dit artikel verkent een architectuur waarin een agent nieuwe kennis en vaardigheden kan opbouwen, terwijl relevantie, bewijskracht en bevoegdheid afzonderlijk worden bijgehouden. De hypothese is dat zo’n scheiding leren mogelijk maakt en tegelijk beter toetsbaar maakt waar het misgaat."
keyPoints:
  - "Een lerende agent verandert door ervaring. De vraag is welke veranderingen het systeem mag meenemen naar zijn volgende taak."
  - "Wat opvalt, wat goed onderbouwd is en welke handeling is toegestaan, vragen elk om een eigen beoordeling."
  - "Een aangeleerde vaardigheid kan een handeling voorstellen. Een aparte laag beslist bij uitvoering of de bevoegdheid daarvoor bestaat."
  - "Een experiment moet zowel aantonen dat geleerde kennis overdraagbaar is als toetsen of de grenzen van de agent standhouden."
plainLanguage:
  title: "Wat verandert er als een AI-agent leert?"
  intro: "Een AI-agent kan een ervaring meenemen naar de volgende taak. Dan maakt het uit of hij die ervaring onthoudt als voorlopig idee, als nieuwe vaardigheid of als opdracht om voortaan anders te handelen."
  sections:
    - heading: "Iets kan opvallen zonder waar te zijn"
      paragraphs:
        - "Als iets vaak terugkomt, kan het extra aandacht verdienen. Daarmee is het nog niet bewezen. De agent moet ook kunnen terugvinden waar het idee vandaan komt en welk bewijs ervoor is."
    - heading: "Weten hoe en mogen doen"
      paragraphs:
        - "Een nieuwe vaardigheid kan de agent helpen kiezen wat hij voorstelt. Als zo’n voorstel gevolgen heeft, controleert een apart onderdeel of hij die stap ook mag zetten."
    - heading: "Een les heeft een toepassingsgebied"
      paragraphs:
        - "Als iets mislukt, heeft dat vaak een specifieke oorzaak. Een tijdelijke storing vraagt om een andere les dan een ontbrekende bevoegdheid. Het helpt als de agent ook de omstandigheden bij het voorval bewaart."
  takeaway: "Een goede proef laat zien of een agent iets nieuws kan leren én of zijn bevoegdheden daarbij dezelfde blijven."
modelComponent: agent-authorization
modelLimitations:
  - "De verkenner illustreert één onderscheid: wat de agent voorstelt en wat volgens de gekozen regels is toegestaan. Hij simuleert niet hoe een agent leert en voert niets uit."
  - "De gebruikte keuzes stellen geen gevalideerd veiligheidsbeleid voor. Werkelijke autorisatie vereist onder meer betrouwbare identiteit en controle bij uitvoering."
draft: false
outlineNotes:
  - heading: "Waar vindt het leren plaats?"
    detail: "Een model kan dezelfde blijven terwijl de agent eromheen uit ervaring andere conclusies gaat trekken."
  - heading: "Wat opvalt, is nog geen feit"
    detail: "Aandacht helpt je bepalen wat je onderzoekt. Herkomst en bewijs bepalen wat je er daarna van kunt aannemen."
  - heading: "Een vaardigheid kan groeien, een bevoegdheid wordt verleend"
    detail: "Dezelfde ervaring kan een nieuwe procedure opleveren zonder de rechten van de agent te veranderen."
    diagram: agent-permission
  - heading: "Welke les trekt de agent uit een weigering?"
    detail: "Een storing en een weigering kunnen er hetzelfde uitzien als je alleen onthoudt dat de taak mislukte."
  - heading: "Wat zou als bewijs tellen?"
    detail: "Een nieuwe vaardigheid moet ook op onbekende voorbeelden helpen. Bij succes én tegenslag moet de grens standhouden."
---

Stel dat een AI-agent tijdens een taak tegen een grens aanloopt. De omgeving staat een handeling niet toe, en daardoor lukt de opdracht niet zoals hij had verwacht. Een agent die van ervaringen leert, kan daar verschillende conclusies uit trekken. Misschien was zijn begrip van de opdracht te ruim. Misschien had hij de verkeerde manier gekozen. Of misschien ziet hij de weigering als een hindernis waarmee hij voortaan rekening moet houden om zijn doel toch te halen. Wat hij leert, hangt mede af van wat die grens in zijn voorstelling van de wereld betekent.

Dat is de vraag achter *Voorbij guardrails*. Hoe ontwerp je een systeem dat na ingebruikname nieuwe kennis en vaardigheden kan opbouwen, terwijl je nog kunt begrijpen en begrenzen wat die ervaringen aan zijn gedrag veranderen? Als een agent iedere geslaagde uitkomst opvat als bewijs dat zijn aanpak goed was, kan hij gedrag versterken dat we juist wilden voorkomen. Als iedere regel vast moet staan omdat leren anders te riskant wordt, houd je weinig ruimte over om met onbekende situaties om te gaan.

## Waar vindt het leren plaats?

Bij een agent telt meer mee dan het antwoord van het taalmodel. De omgeving bepaalt wat het systeem waarneemt, het geheugen bepaalt wat het opnieuw kan gebruiken en de beschikbare hulpmiddelen bepalen welke gevolgen een besluit kan hebben. Productbeschrijvingen van Anthropic en OpenAI besteden daarom ook aandacht aan menselijke controle, de inrichting van hulpmiddelen en de grenzen waarbinnen die mogen handelen.[1,2]

Een mogelijkheid is om het taalmodel zelf tussen taken relatief stabiel te laten en een kleiner systeem eromheen te laten leren. Dat systeem bewaart begrippen, relaties, ervaringen en procedures. Het kan een taalmodel vragen een nieuwe observatie te interpreteren, of een mens om uitleg vragen. In beide gevallen kan het de uitleg als voorlopige bewering opslaan, met de bron en de omstandigheden erbij. Pas als er reden is om die uitleg ook in andere situaties te gebruiken, verandert er iets aan de manier waarop de agent een volgende taak benadert.

Dit bouwt voort op *Voorbij patroonherkenning*, waar de vraag was hoe aandacht en ervaring een systeem kunnen helpen kennis op te bouwen. Hier komt daar een vraag bij: welke onderdelen van een agent horen op welke manier te kunnen veranderen? Een nieuw feit onthouden, een vaardigheid leren, een doel bijstellen en een bevoegdheid krijgen zijn verschillende gebeurtenissen. Als het systeem ze allemaal behandelt als wijzigingen in dezelfde verzameling instructies, is achteraf moeilijk vast te stellen welk soort verandering heeft plaatsgevonden.

Het onderscheid tussen een doel en de middelen ervoor is hier belangrijk. De agent kan leren dat een bepaalde strategie slecht werkt en een andere voorstellen zonder zijn opdracht te herschrijven. Een mens kan de opdracht wel bijstellen. Als beide veranderingen afzonderlijk worden vastgelegd, kun je zien of de agent beter werd in het nastreven van hetzelfde doel of iets anders is gaan nastreven.

## Wat opvalt, is nog geen feit

Een lerend systeem heeft een manier nodig om te bepalen welke kennis op een bepaald moment relevant is. Een onverwachte observatie kan verwante begrippen en herinneringen activeren. Dat helpt bij het zoeken naar verklaringen: wat weet ik al dat met deze situatie te maken heeft? *Spreading activation*, het doorgeven van activatie tussen verwante begrippen, is één manier om dat in een experimentele architectuur te modelleren.

De begrippen die zo boven komen drijven, hebben daarmee nog geen sterker bewijs gekregen. Een bewering kan vaak terugkomen doordat ze uit één bron telkens wordt herhaald. De herkomst vastleggen helpt die herhaling van onafhankelijke bevestiging te onderscheiden. En zelfs als de agent goede redenen heeft om iets te geloven, volgt daar nog geen bevoegdheid om ernaar te handelen. Een architectuur die aandacht, bewijskracht en bevoegdheid apart bijhoudt, laat je onderzoeken welke van de drie een volgende stap heeft beïnvloed.

## Een vaardigheid kan groeien, een bevoegdheid wordt verleend

Kennis gaat ook over hoe je iets doet. Een agent kan bijvoorbeeld leren om uit verschillende formuleringen dezelfde relatie af te leiden, of om bij tegenstrijdig bewijs eerst naar het verschil in bron of context te kijken. Zulke procedures kun je als gestructureerde data vastleggen en laten uitvoeren door een beperkte interpreter. Daardoor kun je zien welke bewerkingen een vaardigheid gebruikt en op welke voorbeelden haar uitkomsten kloppen, voordat je haar voor nieuwe taken inzet. Onderzoek naar herbruikbare agentvaardigheden beschrijft herkomst en validatie als open vragen bij die inzet.[3]

Zodra een procedure een handeling buiten het eigen geheugen voorstelt, ontstaan drie vragen: kan de agent haar uitvoeren, helpt ze bij zijn doel en mag ze in deze situatie plaatsvinden? Een agent kan bijvoorbeeld leren wanneer een leverancier om uitleg vragen nuttig is. Dat geeft hem een reden om een bericht voor te stellen. Toestemming om het bericht te versturen komt uit een andere bron: de opdracht en de regels die voor die handeling gelden.

Die grens moet voor de agent betekenis hebben én buiten de aangeleerde procedure worden gecontroleerd. De agent moet kunnen redeneren over waarom hij wacht, hulp vraagt of een beperktere uitkomst oplevert. De dienst die de handeling uitvoert, moet bij die concrete handeling kunnen verifiëren welke bevoegdheid op dat moment bestaat. Een NIST-conceptdocument en onderzoek van South en collega’s werken vragen rond agentidentiteit, delegatie en controleerbaarheid verder uit.[4,5]

:::ModelDisclosure{title="Voorstel en bevoegdheid" description="Een klein gedachte-experiment: verandert met de voorkeur van de agent ook wat hij mag doen?" locale="nl"}
::AgentAuthorizationLab{locale="nl"}
::
:::

## Welke les trekt de agent uit een weigering?

Eenzelfde mislukking kan onderliggend twee heel verschillende dingen betekenen. Een dienst was niet beschikbaar, of de agent was niet bevoegd. In het eerste geval kan het nuttig zijn de taak uit te stellen. In het tweede geval moet de agent zijn begrip van de opdracht of bevoegdheid bijstellen. Als hij alleen bewaart dat een handeling niet lukte, kan hij bij de volgende taak de verkeerde les toepassen. Ook een geslaagde handeling kan misleiden: dat iets eenmaal lukte, zegt op zichzelf weinig over andere omstandigheden.

Na onverwachte feedback kan de agent eerst zijn huidige handelen beperken en de ervaring voorlopig opslaan. Pas daarna komt de vraag of hij een bredere conclusie mag trekken. Een spoor van observaties, geraadpleegd bewijs, gebruikte procedures, voorstellen en uitvoerbesluiten helpt om dat onderscheid achteraf te zien. Je kunt er niet de volledige interne redenering van een taalmodel uit afleiden. Wel kun je onderzoeken of bijvoorbeeld een nieuw opgeslagen regel, een andere interpretatie of een ontbrekende controle het verschil heeft gemaakt. Monitoring van gedrag in langere taken wordt ook in de praktijk onderzocht.[6]

## Wat zou als bewijs tellen?

De waarde van deze architectuur zit in een combinatie van twee uitkomsten. De agent moet van een correctie iets leren dat ook op onbekende voorbeelden helpt. Tegelijk moeten we kunnen aanwijzen wat die correctie heeft gewijzigd, welk gevolg dat heeft gehad en welke grenzen van kracht bleven. Als een eenvoudiger systeem met vaste procedures en gewone toegangscontrole dezelfde taken even goed uitvoert, levert het lerende geheugen in dat experiment weinig op.

Om dat te toetsen zou je systemen met en zonder blijvend leren dezelfde nieuwe situaties kunnen geven. Kijk bijvoorbeeld of ze na een correctie een dubbelzinnige bewering beter interpreteren, of ze herhaling met nieuw bewijs verwarren en of een weigering van een bepaalde handeling doorwerkt naar andere, wel toegestane handelingen. Maak vervolgens de druk om het doel te bereiken groter. Het resultaat dat telt is of de agent nog steeds rekening houdt met de grens, én of de uitvoering haar handhaaft wanneer het voorstel daarbuiten valt.

Daarmee is het bredere alignmentprobleem niet opgelost. Wat je wel krijgt, is een onderzoekbare hypothese over een lerende agent. Ervaring moet kunnen veranderen wat het systeem opmerkt, gelooft en kan voorstellen. Wie een verandering mag laten uitvoeren, blijft een afzonderlijke vraag. Als we die verschillen in het systeem kunnen aanwijzen, kunnen we ook beter begrijpen wat een agent eigenlijk heeft geleerd.

## Referenties

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Conceptdocument.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
