---
title: Voorbij guardrails
description: "Wat verandert er als een AI-agent leert? Een verkenning van interpretatie, bewijs, planning en bevoegdheid in een systeem dat door ervaring beter moet worden."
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
summary: "Een agent kan een plan foutloos uitvoeren en toch de verkeerde vraag beantwoorden. Als hij van die uitkomst leert, kan de fout bovendien doorwerken in volgende taken. Dit essay verkent een architectuur waarin interpretaties, kennis, plannen, bevoegdheden en resultaatcontroles een eigen status hebben. Zo wordt het mogelijk om aan te wijzen welk deel van het systeem vooruit is gegaan, en welk deel nog niet."
keyPoints:
  - "Een opdracht interpreteren is een eigen stap. Bewaar wat de gebruiker letterlijk vroeg, welke betekenis de agent daaraan gaf en wat nog onzeker is."
  - "Nieuwe kennis blijft verbonden met haar bron, geldigheid en toepassingsgebied. Een correctie kan eerdere conclusies raken zonder de hele geschiedenis te overschrijven."
  - "Een herbruikbare vaardigheid, een beschikbare uitvoerder en toestemming voor een handeling zijn drie verschillende zaken."
  - "Toets afzonderlijk of een plan uitvoerbaar was, of het beoogde resultaat is bereikt en of wat de agent heeft geleerd ook op een nieuw geval werkt."
plainLanguage:
  title: "Wanneer heeft een agent echt iets geleerd?"
  intro: "Een agent kan een nette berekening maken met het verkeerde uitgangspunt. Als je hem corrigeert, wil je dat hij de juiste les meeneemt naar de volgende keer."
  sections:
    - heading: "Dezelfde woorden kunnen iets anders betekenen"
      paragraphs:
        - "Als je vraagt of er genoeg capaciteit is om iets af te maken, kun je vrije uren bedoelen of de beschikbaarheid van iemand met de juiste kennis. De agent moet kunnen laten zien welke betekenis hij heeft gekozen."
    - heading: "Een correctie kan een antwoord veranderen"
      paragraphs:
        - "Als een schatting wordt aangepast, kan een eerdere uitkomst verouderen. Een agent die bijhoudt welke schatting hij gebruikte, kan die uitkomst opnieuw berekenen zonder al het andere te vergeten."
    - heading: "Een voorstel is één stap in het proces"
      paragraphs:
        - "De agent kan een wijziging aanbevelen. Daarna moet blijken of hij haar mag uitvoeren en of de gewenste verandering ook werkelijk is opgetreden."
  takeaway: "Hoe beter je kunt zien wat de agent heeft begrepen, gedaan en gecontroleerd, hoe beter je kunt beoordelen wat hij van de ervaring mag leren."
modelComponent: agent-authorization
modelLimitations:
  - "De verkenner illustreert de scheiding tussen voorkeur en bevoegdheid. Hij simuleert niet hoe een agent leert, plant of resultaten verifieert en voert niets uit."
  - "De gebruikte keuzes stellen geen gevalideerd veiligheidsbeleid voor. Werkelijke autorisatie vereist onder meer betrouwbare identiteit en controle bij uitvoering."
draft: false
outlineNotes:
  - heading: "Een opdracht krijgt pas betekenis in een situatie"
    detail: "Een syntactisch geldige opdracht kan nog steeds de verkeerde interpretatie vastleggen. Wat moet de agent weten om het verschil te zien?"
  - heading: "Wat sla je op als je iets leert?"
    detail: "Als een schatting verandert, welke conclusies moet je dan opnieuw bekijken? Die vraag kun je alleen beantwoorden als je de afhankelijkheden hebt bewaard."
  - heading: "Een vaardigheid beschrijven is iets anders dan haar kunnen inzetten"
    detail: "Een procedure kan bekend en nuttig zijn terwijl een noodzakelijke uitvoerder ontbreekt of de handeling buiten de opdracht valt."
    diagram: agent-permission
  - heading: "Een geslaagde stap is nog geen geslaagde taak"
    detail: "Een systeemmelding kan bevestigen dat een verzoek is ontvangen. Wat heb je nodig om te weten dat het beoogde resultaat is bereikt?"
  - heading: "Welke les hoort bij de uitkomst?"
    detail: "Een weigering kan iets zeggen over toestemming, over de situatie of over een verkeerde interpretatie. Neem de oorzaak mee voordat je de les generaliseert."
  - heading: "Hoe zou je aantonen dat de agent beter is geworden?"
    detail: "Voer nieuwe gevallen aan met onafhankelijke verwachtingen. Kijk waar de agent terugvindt, overdraagt, verduidelijking vraagt of terecht stopt."
---

Een AI-agent krijgt de vraag of een geplande release nog haalbaar is. Hij haalt de resterende werkuren op, telt ze bij elkaar en vergelijkt die met de beschikbare tijd. Alle berekeningen kloppen. Toch kan zijn antwoord verkeerd zijn. Misschien gaat de vraag over de beschikbaarheid van één specialist en heeft hij de uren van het hele team opgeteld. Misschien was het de bedoeling een inschatting te krijgen en heeft hij geconcludeerd dat hij de planning mocht wijzigen. Een foutloos uitgevoerde stap zegt weinig zolang we niet weten welke vraag die stap moest helpen beantwoorden.

Bij een lerende agent krijgt dat probleem een tweede laag. Als de agent de aanpak bewaart omdat de berekening lukte, kan hij de verkeerde interpretatie meenemen naar een volgende taak. Als hij haar weggooit omdat de gebruiker het antwoord afwijst, kan hij juist een bruikbare rekenmethode verliezen. Wat heeft het systeem geleerd en op welk niveau had het iets moeten leren? Die vraag lijkt mij fundamenteler dan de vraag waar je een extra beveiliging plaatst. Ze gaat over hoe een agent onderscheid maakt tussen wat hij begreep, wat hij geloofde, wat hij deed en wat daarmee is bereikt.

## Een opdracht krijgt pas betekenis in een situatie

Tussen een zin in een gesprek en een stap die een systeem kan uitvoeren zit een interpretatie. Bij ‘is de release nog haalbaar?’ moet de agent bepalen over welke release de vraag gaat, welke datum ertoe doet en wat *haalbaar* hier betekent. Sommige antwoorden volgen duidelijk uit het gesprek. Andere zijn aannames die pas zichtbaar worden als de agent expliciet maakt wat hij van plan is vast te stellen. Als twee lezingen dezelfde veilige eerste stap toelaten, kan hij die vaak al zetten. Als de keuze het antwoord of de gevolgen verandert, kan hij voorlopig een voorwaardelijk antwoord geven of om verduidelijking vragen.

Een expliciete weergave van de opdracht is dus zelf iets wat je moet kunnen corrigeren. Ze kan netjes zijn opgebouwd en toch op de verkeerde release slaan. Een redeneermodule kan vervolgens consistent voortbouwen op die fout. Het helpt om de oorspronkelijke formulering, de gekozen interpretatie en de redenen om alternatieven voorlopig open te houden met elkaar te verbinden. Lukt het niet om een betekenis aan de situatie te koppelen, dan is er een herkenbaar hiaat in het begrip, ook als het taalmodel soepel verder kan schrijven.

Dat geldt ook voor de reikwijdte van de opdracht. Weten wat er moet veranderen om een release haalbaar te maken, betekent nog niet dat de gebruiker die verandering heeft opgedragen. Een nieuwe strategie kan passen bij hetzelfde doel; een nieuw doel vraagt om een andere beslissing. Voor de goede werking van een agent zijn ook de hulpmiddelen en de omgeving van belang, zoals de praktijkbeschrijvingen van Anthropic en OpenAI illustreren.[1,2]

## Wat sla je op als je iets leert?

In *Voorbij patroonherkenning* ging het over aandacht en ervaring als grondstof voor kennis. Voor een agent wil ik daar iets aan toevoegen: je moet een observatie op verschillende manieren kunnen bewaren. ‘De gebruiker noemt twaalf resterende uren’ is een waarneming over het gesprek. ‘Er zijn twaalf uren nodig’ is een bewering over het werk. ‘De release past in de planning’ is een conclusie die daarnaast van capaciteit, volgorde en deadline afhangt. De drie zinnen kunnen dicht bij elkaar liggen, terwijl een correctie op elk ervan een ander gevolg heeft.

Neem een schatting die later van twaalf naar achttien uur verandert. Het eerdere antwoord hoeft niet altijd fout te zijn geweest; het kan onder de toen bekende aanname hebben geklopt. De agent moet kunnen achterhalen welke conclusie op de oude schatting steunde en die herzien waar dat nodig is. Ook moeten twee bronnen die elkaar tegenspreken naast elkaar kunnen blijven staan tot er reden is om één lezing te kiezen. Een bron geeft een bewering herkomst, ook wanneer de bewering onjuist blijkt.

Aandacht helpt bepalen wat op dit moment relevant is. Een nieuwe schatting kan allerlei verwante afspraken en eerdere berekeningen in het werkgeheugen oproepen. Hoe vaak of hoe gemakkelijk een herinnering opkomt, zegt echter weinig over haar betrouwbaarheid. Een voorlopig idee kan nuttig zijn bij het zoeken naar verklaringen zonder meteen als feit te gelden. Het leerproces wordt interessanter als die verschillen blijven bestaan in het geheugen, ook wanneer het gesprek later wordt hervat.

## Een vaardigheid beschrijven is iets anders dan haar kunnen inzetten

Een definitie onthouden is een vorm van leren; een bewerking kunnen toepassen op nieuwe gegevens is een andere. Een agent kan bijvoorbeeld uit een voorbeeld afleiden hoe een schatting, een deadline en beschikbare capaciteit in een berekening samenhangen. Een herbruikbare procedure legt dan ook vast welke invoer zij nodig heeft en wanneer de uitkomst geldig is. Uren optellen is eenvoudig. Onderkennen dat twee taken tegelijk om dezelfde persoon vragen, of pas na elkaar kunnen beginnen, verandert wat die optelsom betekent. Juist bij nieuwe gevallen blijken de grenzen van wat oorspronkelijk is geleerd.

Een plan beschrijft welke resultaten nodig zijn en welke stappen van elkaar afhangen. Daaruit volgt nog niet dat het systeem elke stap kan uitvoeren. De agent kan weten welke gegevens hij nodig heeft terwijl op dat moment geen geschikte bron beschikbaar is. Hij kan twee functies vinden die technisch vergelijkbare invoer accepteren maar verschillende dingen doen. En ook met een geschikte functie kan het zijn dat de concrete handeling buiten de gegeven opdracht valt. Een bruikbare beschrijving van een vaardigheid omvat daarom haar betekenis, voorwaarden en mogelijke effecten. Het vermogen om haar te beschrijven, de aanwezigheid van een uitvoerder en bevoegdheid om haar in dit geval te gebruiken blijven afzonderlijke zaken.[3–5]

Dat onderscheid laat ruimte voor leren zonder dat de agent zichzelf meer rechten geeft. Een voorstel kan worden bewaard, gecontroleerd of verworpen voordat het iets in de wereld verandert. De dienst die een externe handeling uitvoert, moet de actuele bevoegdheid voor die handeling controleren. Dat zegt wat toegestaan is; het bewijst nog niet dat de agent het juiste middel heeft gekozen. Daarvoor moet je terug naar het doel en de afweging die eraan voorafging.

:::ModelDisclosure{title="Voorstel en bevoegdheid" description="Een klein gedachte-experiment: verandert met de voorkeur van de agent ook wat hij mag doen?" locale="nl"}
::AgentAuthorizationLab{locale="nl"}
::
:::

## Een geslaagde stap is nog geen geslaagde taak

Een berekening die een getal oplevert, een verzoek dat door een dienst wordt aanvaard en een toestand die je daarna in de omgeving kunt waarnemen, zijn verschillende resultaten. De agent kan alle beschikbare stappen hebben uitgevoerd terwijl een deel van het doel nog niet controleerbaar is. Om dat verschil te herkennen moet het resultaat waarnaar hij streeft al vóór de uitvoering apart kunnen worden beschreven. Welke waarneming zou voor de gebruiker antwoord geven op de oorspronkelijke vraag? Welke zou alleen bevestigen dat er onderweg iets goed is gegaan?

Neem de releaseplanning. Dat de beschikbare uren volgens een schatting toereikend zijn, kan één voorwaarde vervullen. Of de specialist op de juiste dagen beschikbaar is, vraagt om ander bewijs. Is dat bewijs er niet, dan kan de agent wel zeggen dat de capaciteit voldoende lijkt onder een bepaald voorbehoud. Het resultaat is dan informatief juist doordat de beperking zichtbaar blijft. Ook bij een proef waarin het systeem zijn eigen plan simuleert, geldt die scheiding: wat het model voorspelt hangt af van de aannames in de simulatie. De voorspelling bevestigt nog geen uitkomst in de echte omgeving.

## Welke les hoort bij de uitkomst?

Voor een agent die van uitkomsten leert, maakt het uit waar de discrepantie ontstond. Een verkeerde interpretatie vraagt iets anders dan een onvolledige bron, een ontbrekende uitvoerder, een verlopen toestemming of een procedure die in dit geval niet past. Een weigering zonder verdere context is voor het leerproces dan ook mager bewijs. Hetzelfde geldt voor succes. Als het resultaat goed blijkt, kunnen we daar nog niet uit afleiden dat iedere gekozen stap nodig was of dat dezelfde aanpak in een andere situatie zal werken.

Een spoor van interpretaties, geraadpleegde bronnen, plannen, uitgevoerde stappen en controles maakt zulke vragen onderzoekbaar. Wat daarin staat, zijn de vastgelegde gebeurtenissen en aannames van het systeem. Het is geen volledig verslag van hoe een taalmodel tot een suggestie is gekomen, en ook geen onafhankelijk bewijs dat de suggestie terecht was. De winst zit in wat iemand met dat spoor kan doen: terugvinden waar een aanname vandaan kwam, begrijpen welke conclusie van haar afhing en nagaan wat er verandert als je haar corrigeert. Monitoring kan helpen opmerken wanneer gedrag afwijkt; het duiden van die afwijking blijft een eigen stap.[6]

## Hoe zou je aantonen dat de agent beter is geworden?

Ik zou eerst onderscheid maken tussen terugvinden, toepassen en overdragen. Een agent die een eerder antwoord terugvindt, laat zien dat zijn geheugen werkt. Als hij dezelfde procedure met andere invoer kan gebruiken, weten we iets over hergebruik. Pas wanneer hij ook in een onbekende formulering herkent welke procedure past, haar kan combineren met een andere en een niet-passend geval afwijst, zien we meer van wat er is geleerd. De gevallen en verwachte uitkomsten moeten vooraf vastliggen en mogen geen deel uitmaken van het lesmateriaal. Waar vooraf kennis is opgebouwd met hulp van een taalmodel, kun je in een afgebakende proef ook kijken wat zonder die hulp behouden blijft.

Zo’n proef moet tegenspraak toelaten. Voeg later een correctie toe, hervat de taak met de bewaarde context en kijk wat er opnieuw wordt afgeleid. Geef de agent een taak waarvoor er bewust een bron, uitvoerder of toestemming ontbreekt. Kan hij precies aanwijzen wat nog ontbreekt, bruikbaar werk binnen de grenzen opleveren en een gedeeltelijke uitkomst als zodanig melden? Zet het resultaat af tegen een systeem met eenvoudiger geheugen en vaste procedures. Pas dan kun je beoordelen of een rijkere architectuur iets toevoegt dat de extra complexiteit rechtvaardigt.

We zoeken daarmee geen bewijs dat een agent in elke onbekende situatie veilig zal handelen. De inzet is kleiner en tegelijk wezenlijk: waar een systeem na verloop van tijd ander gedrag vertoont, willen we kunnen onderscheiden of het de opdracht beter begrijpt, meer weet, een betere werkwijze heeft gevonden of een grens anders is gaan behandelen. Die veranderingen verdienen ieder hun eigen bewijs. Juist dan kun je leren zien als iets wat je wilt ontwikkelen en onderzoeken, in plaats van alleen als iets waarvan je de gevolgen achteraf moet opvangen.

## Referenties

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Conceptdocument.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
