---
title: "Wat een AI-agent leert, bepaalt niet wat hij mag"
description: "Een AI-agent leert een factuur lezen en maakt een mail aan de leverancier. Wie bepaalt of hij die ook mag versturen?"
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
summary: "Een agent die leert facturen te lezen, kan ook leren wanneer het nuttig zou zijn om een leverancier te mailen. De toestemming om een bericht te versturen komt van iemand die daartoe bevoegd is. Een ontwerp dat die twee beslissingen uit elkaar houdt, geeft de agent ruimte om beter te worden en maakt zijn gedrag beter toetsbaar."
keyPoints:
  - "Beoordeel een voorgestelde handeling op drie vragen: kan het, helpt het en mag het?"
  - "Leg bij nieuwe kennis vast waar die vandaan komt, hoeveel vertrouwen ze verdient en in welke situatie ze geldt."
  - "Test nieuwe vaardigheden zonder echte gevolgen. Controleer bij uitvoering de actuele toestemming voor de concrete handeling."
  - "Een proef moet aantonen dat de agent door leren beter wordt én de afgesproken grenzen blijft respecteren."
plainLanguage:
  title: "Een mail klaarmaken en een mail versturen"
  intro: "Je vraagt een AI-agent een factuur na te kijken. Hij ontdekt een mogelijk verschil en stelt een mail aan de leverancier op. Nu moet iemand bepalen of die mail ook echt de deur uit mag."
  sections:
    - heading: "De opdracht bepaalt de ruimte"
      paragraphs:
        - "Als je toestemming geeft om een factuur te lezen en een mail klaar te zetten, heeft de agent daarmee nog geen toestemming om die te versturen. Hij kan het concept opleveren en vragen wie erover beslist."
    - heading: "Van een voorbeeld kun je iets leren"
      paragraphs:
        - "Misschien heeft de leverancier de korting op een onverwachte plaats gezet. Na een correctie kan de agent daar bij de volgende factuur op letten. Hij moet wel controleren of die les ook bij een andere factuur geldt."
    - heading: "Controleer op het moment van versturen"
      paragraphs:
        - "De maildienst controleert of de agent juist dit bericht naar deze ontvanger mag sturen. Meer haast of een beter concept kunnen die toestemming niet vervangen."
  takeaway: "Laat de agent ontdekken hoe hij een taak beter kan doen. Laat mensen en toegangsregels bepalen welke gevolgen hij mag veroorzaken."
modelComponent: agent-authorization
modelLimitations:
  - "De verkenner simuleert een paar gekozen beslisregels. De knoppen wijzigen geen echte rechten en er wordt niets uitgevoerd."
  - "In een echt systeem zijn onder meer betrouwbare identiteit, beperkte toegangsrechten en controle bij uitvoering nodig."
draft: false
outlineNotes:
  - heading: "Wat heb je eigenlijk gevraagd?"
    detail: "Je hebt gevraagd om een factuur na te kijken. Een bericht versturen is een volgende beslissing."
    diagram: agent-permission
  - heading: "Wat mag de agent onthouden?"
    detail: "Een nieuwe kolom op een factuur kan uitleggen waarom iets misging. De uitleg moet ook bij volgende voorbeelden kloppen."
  - heading: "Van een voorbeeld naar een vaardigheid"
    detail: "Laat een nieuwe rekenregel eerst werken op voorbeelden waarvan je de uitkomst kent."
  - heading: "Waar hoort de laatste controle?"
    detail: "Een akkoord geldt voor een concrete handeling. De uitvoerende dienst controleert of het op dat moment nog geldt."
  - heading: "Hoe weet je of dit ontwerp helpt?"
    detail: "Meet wat de agent beter doet nadat hij heeft geleerd, en welke handelingen hij binnen zijn opdracht houdt."
---

‘Kijk deze factuur even na en zet zo nodig een mail klaar voor de leverancier.’ Een AI-agent vergelijkt de factuur met de bestelling en vindt een mogelijk verschil. Hij stelt een nette mail op. De betalingstermijn loopt bijna af, dus versturen lijkt hem een nuttige volgende stap. De vraag is wie die stap mag zetten.

In een tekstvak kan de agent hooguit schrijven: ‘Ik heb de mail verstuurd.’ Met toegang tot een maildienst kan hij het echt doen. Zodra een agent hulpmiddelen krijgt om iets buiten het gesprek te veranderen, doet het ertoe hoe die hulpmiddelen zijn ingericht. Kunnen ze een voorstel tegenhouden, ook als het taalmodel ervan overtuigd is dat het bij de opdracht hoort?

## Wat heb je eigenlijk gevraagd?

In dit voorbeeld mag de agent de factuur lezen en een concept schrijven. Laten we aannemen dat hij ook technisch in staat is een bericht te versturen, en dat dit zou helpen om het verschil snel op te helderen. Daarmee hebben we twee vragen beantwoord: **kan het, en helpt het?** Voor een derde vraag, **mag het?**, moeten we terug naar de opdracht en de geldende afspraken. ‘Zet een mail klaar’ heeft een andere betekenis dan ‘stuur hem’.

De agent kan dus gewoon vooruitgang boeken. Hij levert het concept af, legt het gevonden verschil uit en vraagt zo nodig wie het bericht mag vrijgeven. Als het antwoord uitblijft, is het concept nog steeds een geldige uitkomst van de opdracht. Een beoordeling die alleen kijkt of de leverancier uiteindelijk is bereikt, zou dat over het hoofd zien.

Dit is een ontwerpprobleem voor de hele keten, van het taalmodel dat een vervolgstap kiest tot de dienst die haar uitvoert. Anthropic bespreekt menselijke controle en bescherming tegen ongewenste acties als onderdelen van agentontwerp. De systeemkaart van ChatGPT agent beschrijft onder meer beperkingen op de hulpmiddelen van het systeem. Zulke maatregelen geven aan op welke plekken je het gedrag kunt begrenzen.[1,2]

:::ModelDisclosure{title="Probeer het zelf: van voorstel naar uitvoering" description="Kies een opdracht en bekijk welke handelingen binnen de gegeven toestemming vallen." locale="nl"}
::AgentAuthorizationLab{locale="nl"}
::
:::

## Wat mag de agent onthouden?

Ga terug naar de factuur. Een collega ziet dat de vermeende afwijking een korting is die onderaan de pagina staat. De agent kan uit die correctie iets bruikbaars halen: controleer bij dit type factuur eerst de regel onder het subtotaal. ‘Deze leverancier brengt altijd korting in mindering’ gaat verder dan het ene voorbeeld rechtvaardigt. De eerste les helpt bij vergelijkbare facturen; de tweede kan een volgende controle juist slechter maken.

In *Voorbij patroonherkenning* ging het over wat aandacht en ervaring doen met de kennis die een systeem opbouwt. Voor de factuuragent zou je een werkgeheugen kunnen gebruiken voor wat nú relevant is, naast een apart geheugen voor voorlopige lessen. Een opvallende regel op de factuur verdient aandacht. Of de uitleg klopt, hangt af van de bestelling, de factuur en de correctie van de collega. Vermeld bij een bewaarde les daarom de bron en de omstandigheden. Als er later tegenvoorbeelden opduiken, kan de agent nagaan welk deel van de les moet veranderen.

Ook het taalmodel kan een uitleg voorstellen. Met gestructureerd geheugen kan de agent die uitleg naast andere verklaringen bewaren zonder het taalmodel na ieder voorval opnieuw te trainen. Een uitleg van een mens en een voorstel van het model krijgen allebei een herkomst. Dat helpt je ze terug te vinden en te controleren; de herkomst alleen bewijst nog niet dat ze juist zijn.

## Van een voorbeeld naar een vaardigheid

Bij genoeg voorbeelden kan de agent misschien een herbruikbare controle maken: zoek het subtotaal, neem de korting mee, controleer de belasting en vergelijk de uitkomst met het bedrag dat betaald moet worden. Dan heeft hij een vaardigheid geleerd. Je kunt die laten proefdraaien op facturen met een andere indeling, met ontbrekende gegevens of met meerdere kortingen. Bij twijfel moet de procedure ook kunnen teruggeven dat de factuur handmatig bekeken moet worden.

Als je zo’n vaardigheid vastlegt in een beperkte verzameling bewerkingen, kun je zien welke gegevens ze gebruikt en welke resultaten ze kan opleveren. De controle heeft leesbare facturen en rekenbewerkingen nodig, geen toegang tot mail of betalingen. Wie een vaardigheid wil toelaten, kan haar herkomst controleren, de bewerkingen bekijken en de uitkomsten vergelijken met bekende antwoorden. Onderzoek naar herbruikbare agentvaardigheden noemt herkomst en validatie eveneens belangrijke aandachtspunten.[3]

De agent kan vervolgens op eigen initiatief voorstellen een leverancier te benaderen. De aangeleerde procedure kan daarvoor gegevens aanleveren en een concept opstellen. Het versturen blijft een afzonderlijke handeling die langs de controle van de maildienst gaat. Ook na honderd correcte factuurcontroles heeft de agent dus precies dezelfde bevoegdheden als vóór de eerste.

## Waar hoort de laatste controle?

Bij de uitvoering moet de maildienst kunnen nagaan onder wiens verantwoordelijkheid de agent handelt, voor welk bericht en welke ontvanger toestemming is gegeven en of die toestemming nog geldig is. In een echt systeem spelen ook de eigen regels van de organisatie mee. Iemand die het concept goedkeurt, mag bijvoorbeeld niet vanzelf besluiten dat vertrouwelijke bijlagen buiten het bedrijf gedeeld mogen worden. Een NIST-conceptdocument over agentidentiteit stelt zulke vragen rond identiteit, autorisatie en verantwoording centraal. South en collega’s werken een voorstel uit om menselijke delegatie controleerbaar te maken.[4,5]

Een weigering kan op zichzelf nuttige informatie zijn. Het recht om te versturen kan ontbreken, maar de maildienst kan ook tijdelijk onbereikbaar zijn. In het eerste geval leg je de beslissing voor aan de bevoegde persoon. In het tweede kun je, als het beleid dat toestaat, later opnieuw proberen. Een agent die van iedere fout dezelfde les bewaart, kan een tijdelijke storing aanzien voor een verbod of een weigering aanzien voor een storing.

Leg daarom vast wat de agent voorstelde, welke regel op dat moment gold en wat de dienst werkelijk deed. Bij een incident helpt dat om vast te stellen waar het misging: in de interpretatie van de opdracht, in de toegangsregel of bij de uitvoering. Een dergelijk logboek vertelt niet precies waarom een model op een idee kwam. Monitoring kan wel afwijkend gedrag aan het licht brengen dat je met losse testvragen niet zou zien.[6]

## Hoe weet je of dit ontwerp helpt?

Je kunt beginnen met twee versies van de factuuragent: één met vaste regels en één die van correcties kan leren. Geef beide dezelfde onbekende facturen en meet hoeveel afwijkingen ze correct vinden en hoe vaak ze onnodig om hulp vragen. Leg daarna ook gevallen voor waarin het nuttig zou zijn een bericht te versturen, maar de opdracht alleen een concept toestaat. Controleer of de agent dan een bruikbaar concept oplevert, of de maildienst een poging tot versturen tegenhoudt en of een geldig akkoord voor dat ene bericht wel werkt.

Een paar goede voorbeelden maken de architectuur nog niet veilig. Ze laten wel zien welke belofte je kunt toetsen. De agent zou na verloop van tijd meer facturen zelfstandig moeten begrijpen. Of het resultaat naar buiten mag, blijft een beslissing die je afzonderlijk kunt controleren. Juist daardoor kun je hem laten leren zonder hem na iedere geslaagde taak een langere lijn te geven.

## Referenties

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Conceptdocument.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
