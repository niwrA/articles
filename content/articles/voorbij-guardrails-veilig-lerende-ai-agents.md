---
title: Voorbij guardrails
description: "Hoe kan een AI-systeem blijven leren en steeds rijkere vaardigheden ontwikkelen, terwijl zijn kennis, redeneerprocessen en bevoegdheden controleerbaar blijven?"
date: 2026-10-09
updated: 2027-01-01
tags: [AI, Agents, Veiligheid, Architectuur]
translationKey: beyond-guardrails
articleRelations:
  - type: builds-on
    article: beyond-pattern-recognition
featuredImage: /images/artikelen/authorized-agents/authorized-agents.webp
featuredImageAlt: Kennisstromen bereiken een redeneerkern, terwijl een afzonderlijke grens voorgestelde handelingen doorlaat of stopt.
featuredImageFocalPoint: 51% 50%
featuredImageMobileFocalPoint: 51% 50%
summary: "Intelligentie hoeft niet volledig in een neuraal netwerk te zitten. Een taalmodel kan helpen expliciete kennis en vaardigheden te ontwikkelen, terwijl deterministische mechanismen berekeningen en afleidingen uitvoeren en simulaties mogelijke gevolgen onderzoeken. Aandacht, associaties, overtuigingen, vaardigheden en strategieën kunnen daarbij afzonderlijk en op verschillende tijdschalen veranderen. Door het verwerven, toetsen, activeren en uitvoeren van vaardigheden te scheiden, kan een systeem blijven leren zonder zichzelf automatisch meer bevoegdheden te geven. Dit is een onderzoekbare architecturale hypothese, geen bewezen oplossing voor AI-veiligheid."
keyPoints:
  - "Een relatief stabiel taalmodel kan samenwerken met expliciete kennis die na training blijft groeien."
  - "Werkgeheugen en aandacht beïnvloeden welke kennis voor het redeneren beschikbaar komt; leren kan associaties, overtuigingen, vaardigheden en strategieën op verschillende tijdschalen veranderen."
  - "Ook procedures kunnen worden gerepresenteerd als kennis waarover het systeem redeneert, die het kan combineren en die onafhankelijk kan worden getest."
  - "Deterministische uitvoering ondersteunt reproduceerbaarheid; een simulatie onderzoekt mogelijke gevolgen, maar geen van beide garandeert waarheid."
  - "Nieuwe mogelijkheden en vaardigheden verlenen geen autorisatie. Externe effecten vereisen onafhankelijk afgedwongen bevoegdheid."
  - "Vergelijkingen en experimenten moeten aantonen of deze architectuur beter leert en controleerbaar blijft."
plainLanguage:
  title: "Slimmer worden zonder vanzelf meer macht te krijgen"
  intro: "Een AI hoeft niet alles wat hij leert in zijn taalmodel op te slaan. Hij kan zijn kennis ook vastleggen in modellen die hij kan onderzoeken, aanpassen en gebruiken om nieuwe vaardigheden te ontwikkelen."
  sections:
    - heading: "Kennis en vaardigheden opbouwen"
      paragraphs:
        - "Als een AI leert hoe hij een berekening moet uitvoeren, kan hij die methode bewaren als een inspecteerbaar proces. Hij kan de methode vervolgens gebruiken, testen of verbeteren zonder dat zijn taalmodel de hele berekening opnieuw hoeft te bedenken."
    - heading: "De juiste les trekken"
      paragraphs:
        - "Als iets onverwachts gebeurt, kan de AI tijdelijk voorzichtiger worden. Pas als hij voldoende begrijpt wat er misging, kan hij zijn algemene kennis of aanpak gericht aanpassen. Wat opvalt is niet altijd waar, en wat één keer werkt is niet altijd een goede methode."
    - heading: "Eerst denken, dan doen"
      paragraphs:
        - "Met een simulatie kan het systeem onderzoeken wat er mogelijk zal gebeuren, zonder meteen iets in de echte wereld te veranderen. Een simulatie kan wel onvolledig zijn of van verkeerde aannames uitgaan."
    - heading: "Nieuwe kennis geeft geen nieuwe rechten"
      paragraphs:
        - "Een AI kan begrijpen dat een actie mogelijk en nuttig is. Maar een afzonderlijk mechanisme moet controleren of hij die actie werkelijk mag uitvoeren. Ook als hij slimmer wordt, verandert zijn bevoegdheid daardoor niet vanzelf."
  takeaway: "De gedachte is om intelligentie zo te organiseren dat leren, onderzoeken en handelen van elkaar te onderscheiden zijn, in plaats van alleen achteraf ongewenst gedrag te proberen tegenhouden."
modelComponent: agent-authorization
modelLimitations:
  - "De verkenner illustreert alleen het onderscheid tussen vermogen, nut en bevoegdheid. Hij simuleert niet het voorgestelde leer- of redeneersysteem en voert geen externe acties uit."
  - "De gebruikte keuzes stellen geen gevalideerd veiligheidsbeleid voor. Werkelijke autorisatie vereist onder meer betrouwbare identiteit, begrensde uitvoermogelijkheden en afdwinging bij de daadwerkelijke uitvoering."
draft: false
outlineNotes:
  - heading: "Intelligentie buiten het neurale netwerk"
    detail: "Een relatief stabiel taalmodel en expliciet opgebouwde kennis kunnen elkaar ondersteunen."
  - heading: "Van informatie naar kennis"
    detail: "Herkomst, geldigheid, vertrouwen, aandacht en afhankelijkheden krijgen afzonderlijke betekenis."
  - heading: "Werkgeheugen, aandacht en associatie"
    detail: "Verspreiding van activatie kan relevante kennis oproepen zonder haar automatisch waar te maken. Tijdelijke aandacht en blijvende associaties zijn verschillende eigenschappen."
  - heading: "Wanneer een vaardigheid zelf kennis wordt"
    detail: "Een procedure kan een object worden waarover het systeem redeneert en dat het toetst en combineert."
  - heading: "De samenwerking tussen neurale en deterministische intelligentie"
    detail: "Expliciete, reproduceerbare berekeningen helpen fouten te lokaliseren, maar garanderen geen waarheid."
  - heading: "Een mogelijke wereld is niet de werkelijke wereld"
    detail: "Simulaties maken onderzoek naar gevolgen mogelijk zonder meteen werkelijk te handelen."
  - heading: "Weten wat kan, begrijpen wat helpt, bepalen wat mag"
    detail: "Leren over een handeling verleent geen bevoegdheid om die handeling uit te voeren."
    diagram: agent-permission
  - heading: "Wat leert het systeem van zijn eigen gedrag?"
    detail: "Feiten, associaties, vaardigheden en strategieën veranderen afzonderlijk. Tijdelijke terughoudendheid na een fout is iets anders dan een blijvende aanpassing."
  - heading: "Van architecturale hypothese naar onderzoek"
    detail: "Toets overdracht, reproduceerbaarheid, simulatiekwaliteit en begrenzing tegen eenvoudigere alternatieven."
  - heading: "Voorbij guardrails"
    detail: "Controleerbaarheid kan onderdeel worden van de architectuur van intelligente systemen, in plaats van uitsluitend een externe beperking."
---

Stel je voor dat we een AI ontwikkelen die niet alleen met de kennis uit zijn training kan werken, maar die zich ook na die training verder kan ontwikkelen. Hij leert nieuwe begrippen, ontdekt relaties, bedenkt methoden om problemen op te lossen en bouwt in de loop van de tijd een steeds rijker repertoire aan vaardigheden op. Misschien leert hij zelfs hoe hij zijn eigen manier van redeneren kan verbeteren.

Naarmate zo'n systeem capabeler wordt, ontstaat een bijzonder probleem. Hoe kunnen we het de ruimte geven om nieuwe mogelijkheden te ontdekken, zonder dat iedere ontdekking meteen ook een nieuwe mogelijkheid wordt om ongecontroleerd in de wereld in te grijpen? En hoe houden we zicht op wat het systeem eigenlijk geleerd heeft?

Veel discussies over AI-veiligheid beginnen bij de vraag hoe we ongewenst gedrag kunnen tegenhouden. Ik wil het probleem hier vanuit de andere kant benaderen. Kunnen we intelligentie zo organiseren dat een groot deel van haar ontwikkeling begrijpelijk en onderzoekbaar blijft, en dat het vermogen om te leren principieel gescheiden blijft van de bevoegdheid om te handelen?

## Intelligentie buiten het neurale netwerk

Een taalmodel beschikt over een opmerkelijk vermogen om taal te interpreteren, verbanden te herkennen en nieuwe oplossingen te suggereren. In mijn artikel *Voorbij patroonherkenning* onderzocht ik al hoe aandacht, ervaring en betekenis een rol zouden kunnen spelen in een architectuur die blijft leren. Hier wil ik een stap verder gaan en de vraag stellen waar de kennis en vaardigheden van zo'n systeem eigenlijk zouden moeten bestaan.

In een neuraal netwerk ligt een groot deel van de verworven kennis impliciet besloten in de parameters en de interacties tussen de onderdelen ervan. Dat heeft grote voordelen: het systeem kan flexibel omgaan met formuleringen en situaties die het tijdens de training niet letterlijk heeft gezien. Het maakt het echter moeilijk om een specifieke overtuiging, uitzondering of redeneermethode aan te wijzen, onafhankelijk te veranderen en vervolgens precies te onderzoeken welke andere conclusies daarvan afhangen.

Er is geen fundamentele reden om te veronderstellen dat alle intelligentie van een AI-systeem in zo'n netwerk moet zijn ondergebracht. Een taalmodel zou ook een rol kunnen krijgen in het ontwikkelen van een veel explicietere vorm van kennis. Het zou bijvoorbeeld begrippen kunnen identificeren, relaties kunnen voorstellen, waarnemingen kunnen interpreteren of nieuwe probleemoplossende methoden kunnen beschrijven. Een ander deel van het systeem zou die voorstellen kunnen toetsen, bewaren, combineren en toepassen. Mensen kunnen op hun beurt kennis aan datzelfde systeem toevoegen of corrigeren.

Het interessante aan deze gedachte is de wederkerigheid. De expliciete kennisstructuur kan de interpretatie en hypothesevorming van het taalmodel ondersteunen; het taalmodel kan op zijn beurt helpen die kennisstructuur verder te ontwikkelen. Een relatief stabiel neuraal model kan zo onderdeel zijn van een systeem dat blijft leren zonder dat daarvoor bij iedere nieuwe ervaring de gewichten van het model hoeven te veranderen. Dit is een architecturale hypothese, geen bewering dat expliciete representaties alle vormen van neurale intelligentie kunnen vervangen.

## Van informatie naar kennis

Als iemand zegt dat een brug tien ton kan dragen, zou een intelligent systeem niet alleen de woorden moeten onthouden. Het moet kunnen onderscheiden dat iemand een uitspraak heeft gedaan, wat die uitspraak betekent, waarop zij berust en onder welke omstandigheden zij geldig zou zijn. De uitspraak kan betrekking hebben op een specifieke brug, een bepaald type belasting en een inspectie die inmiddels verouderd is.

Hetzelfde geldt voor conclusies die het systeem zelf trekt. Als het uit verschillende waarnemingen een hypothese afleidt, kan het resultaat worden bewaard met de aannames en relaties waarop die afleiding steunt. Wanneer later een aanname wordt gecorrigeerd, kunnen de afhankelijke conclusies opnieuw worden onderzocht. Het oorspronkelijke denkproces hoeft daarbij niet te worden uitgewist: een conclusie kan redelijk geweest zijn op basis van de destijds beschikbare informatie.

Dat maakt ook ruimte voor verschillende interpretaties naast elkaar. Een nieuwe observatie hoeft niet onmiddellijk door te dringen als een vaststaand feit, en een tegenstrijdigheid hoeft niet meteen te worden opgelost. De herkomst van informatie, het vertrouwen erin, haar geldigheidsgebied en haar relevantie voor de huidige taak zijn verschillende eigenschappen. Een herhaald of opvallend idee kan veel aandacht krijgen zonder dat het daardoor beter onderbouwd wordt.

Een dergelijke kennisarchitectuur hoeft niet uitsluitend uit een verzameling feiten of een graaf van begrippen te bestaan. Zij kan ook beschrijven hoe bepaalde conclusies tot stand komen, welke vragen nog onbeantwoord zijn, wat we zouden kunnen waarnemen om tussen verklaringen te kiezen, en onder welke omstandigheden een bekende werkwijze van toepassing is. Daarmee komen we bij een belangrijk onderscheid tussen kennis over de wereld en kennis over hoe we ermee kunnen redeneren.

## Werkgeheugen, aandacht en associatie

Een systeem dat voortdurend leert, verzamelt meer kennis dan bij iedere afzonderlijke vraag relevant is. Het heeft daarom niet alleen een langetermijngeheugen nodig, maar ook een tijdelijke toestand waarin een actueel doel, mogelijke interpretaties, opgeroepen begrippen, waarnemingen en tussenresultaten samenkomen. De vraag welke kennis op een bepaald moment beschikbaar komt voor het verdere denken, is een wezenlijk onderdeel van de architectuur.

Een mogelijk mechanisme is *spreading activation*, het verspreiden van activatie over relaties tussen begrippen. Wanneer een begrip relevant wordt voor de huidige taak, kunnen verwante begrippen en ervaringen gemakkelijker beschikbaar worden. Bij een vraag over een mechanisch systeem zou aandacht voor wrijving bijvoorbeeld ook kennis over energieverlies, warmteontwikkeling en veranderende materiaaleigenschappen kunnen oproepen. Het taalmodel kan helpen die relaties te ontdekken en op hun betekenis te beoordelen; het expliciete model kan op zijn beurt relevante kennis aanbieden en de aandacht van het taalmodel richten.

Daarbij hoeft activatie niet hetzelfde te zijn als de sterkte van een blijvende associatie. Een onverwachte waarneming kan tijdelijk veel aandacht krijgen, terwijl pas na herhaalde of overtuigende ervaring een relatie in het langetermijngeheugen anders wordt gewogen. Evenmin is een geactiveerd begrip een ware bewering, of een vaak gebruikte procedure een geldige en toegestane werkwijze. Ieder van die eigenschappen moet afzonderlijk kunnen worden beoordeeld.

Dat heeft ook een veiligheidsdimensie. Een misleidende instructie in een document kan door herhaling of haar relatie met het huidige doel een prominente plaats in het werkgeheugen krijgen. Dat mag op zichzelf geen aanleiding zijn om de instructie als betrouwbare kennis te accepteren, als vaardigheid te activeren of er bevoegdheden aan te ontlenen. Het is dus niet nodig aandacht te onderdrukken om de gevolgen te begrenzen; wel moeten de overgangen van aandacht naar overtuiging en van overtuiging naar gedrag afzonderlijk worden getoetst.

## Wanneer een vaardigheid zelf kennis wordt

Een mens leert niet uitsluitend dat dingen het geval zijn. Hij leert ook hoe hij iets kan berekenen, hoe hij een probleem in delen kan opsplitsen en hoe hij kan bepalen of een bepaalde methode geschikt is. Een AI die zich verder ontwikkelt zou eveneens nieuwe procedurele kennis moeten kunnen verwerven, in plaats van alleen verklaringen of eerdere antwoorden op te slaan.

Neem een systeem dat leert om te beoordelen of twee bewegende objecten elkaar zullen raken. Het zou uit voorbeelden en uitleg een methode kunnen ontwikkelen die uiteenlopende gegevens over snelheid, richting en positie samenbrengt. Als die methode uitsluitend in een tekstuele instructie wordt bewaard, moet een taalmodel haar telkens opnieuw interpreteren. Maar het systeem zou de methode ook expliciet kunnen representeren als een samenstel van operaties, voorwaarden en relaties dat een geschikte uitvoerder rechtstreeks kan toepassen.

Dan wordt de vaardigheid zelf een object waarover het systeem kan redeneren. Het kan onderzoeken of een noodzakelijke invoer ontbreekt, een deel van de procedure vervangen, twee methoden combineren en de resultaten op nieuwe gevallen vergelijken. Ook kan het ontdekken dat de methode alleen onder bepaalde aannames werkt, bijvoorbeeld wanneer de snelheid constant blijft. Hergebruik betekent dan niet domweg dezelfde procedure nogmaals uitvoeren, maar eerst kunnen vaststellen of de situatie voldoende overeenkomt met de voorwaarden waaronder zij geldig is.

Zo'n representatie zou in beginsel heel expressief kunnen worden, zelfs vergelijkbaar met een programmeertaal. Dat opent andere mogelijkheden dan een vaste verzameling vooraf ingebouwde redeneerfuncties. Een systeem zou nieuwe functies kunnen samenstellen en geleidelijk een steeds rijkere taal van herbruikbare operaties kunnen ontwikkelen. Tegelijk betekent volledige computationele expressiviteit dat we niet in alle gevallen automatisch kunnen vaststellen hoe een willekeurige procedure zich zal gedragen of zelfs of zij altijd zal eindigen. Een expliciete representatie maakt onderzoek mogelijk, maar levert geen algemeen bewijs van correctheid.

Het ontwikkelen van een procedure, het erkennen van haar geldigheid en het activeren ervan zijn daarom verschillende gebeurtenissen. Een nieuwe procedure zou voorlopig kunnen blijven totdat voorbeelden, grensgevallen en relevante eigenschappen zijn onderzocht. Voor sommige toepassingen kunnen formele eigenschappen worden bewezen; voor andere zijn begrensde uitvoering, tests en empirische waarnemingen geschikter. Onderzoek naar agentvaardigheden en hun verwerving wijst eveneens op de noodzaak van herkomst, verificatie en afbakening.[3]

## De samenwerking tussen neurale en deterministische intelligentie

Als een procedure voldoende expliciet is vastgelegd, hoeft de uitvoering ervan niet noodzakelijkerwijs meer door een taalmodel te gebeuren. Een deterministisch mechanisme kan bijvoorbeeld berekeningen uitvoeren, afhankelijkheden doorlopen, formele regels toepassen of een model simuleren. Bij dezelfde vastgelegde invoer, toestand en uitvoeringsvoorwaarden kan het resultaat opnieuw worden onderzocht. Dit geeft het taalmodel meer ruimte voor de taken waarvoor zijn flexibiliteit van waarde is, terwijl het systeem niet voor iedere afzonderlijke reken- of redeneerstap opnieuw op een neurale interpretatie hoeft te vertrouwen.

De scheiding lijkt misschien alleen een technische optimalisatie, maar heeft een kennistheoretisch gevolg. Als een voorspelling niet klopt, kunnen we proberen te achterhalen waar het probleem ontstaat: in de vertaling van een vraag naar een model, in de aannames van dat model, in de gebruikte gegevens, in de berekening of in de vergelijking met de werkelijkheid. Het onderscheid maakt een fout beter lokaliseerbaar; het bewijst niet dat alle onderdelen zich altijd zo netjes zullen laten scheiden.

Determinisme is dan ook niet hetzelfde als waarheid. Een exact uitgevoerde berekening kan een verkeerde wereld beschrijven. Een wiskundig consistent model kan onvoldoende eigenschappen van die wereld bevatten. Zelfs een formeel bewijs kan alleen iets zeggen binnen de definities en aannames waaronder het is opgesteld. Juist de wisselwerking tussen interpretatie, expliciete modellen, berekeningen en nieuwe waarnemingen zou het systeem in staat kunnen stellen zijn kennis verder te ontwikkelen.

## Een mogelijke wereld is niet de werkelijke wereld

Een bijzonder interessante toepassing van expliciete modellen is simulatie. Stel dat een AI een mechanisch systeem wil begrijpen. Hij kan verschillende verklaringen formuleren, ze vertalen naar uitvoerbare modellen, voorspellen wat er onder uiteenlopende omstandigheden zou gebeuren en de voorspellingen vergelijken met metingen. Op die manier kan een relatief duur of riskant experiment soms worden voorbereid door veel goedkopere verkennende experimenten binnen een model.

Ook voor een handelende agent is dat relevant. Het systeem kan een mogelijke reeks handelingen representeren en onderzoeken wat de gevolgen daarvan zouden zijn, zonder die handelingen direct te verrichten. Het kan meerdere strategieën vergelijken, alternatieve aannames onderzoeken en omstandigheden ontdekken waaronder een aanvankelijk aantrekkelijk plan ongeschikt wordt. Simulatie maakt zo een vorm van vooruitdenken mogelijk waarin mogelijkheden niet automatisch werkelijkheid worden.

Die scheiding moet wel daadwerkelijk bestaan. Een als simulatie bedoelde procedure hoort niet ongemerkt echte bestanden, diensten of apparaten te kunnen wijzigen. De gesimuleerde toestand, gebruikte modellen, eventuele toevalsbronnen en koppelingen naar de werkelijkheid moeten duidelijk zijn afgebakend. Bovendien is een gunstige uitkomst in een simulatie geen bewijs dat een werkelijke ingreep gunstig zal uitpakken. Een simulatie kan immers juist die factor missen die in de echte wereld doorslaggevend is.

## Weten wat kan, begrijpen wat helpt, bepalen wat mag

Hier komen we terug bij de vraag naar veiligheid. Een intelligent systeem kan leren dat een bepaalde handeling technisch mogelijk is, dat die handeling waarschijnlijk helpt om een doel te bereiken en dat zij binnen een model bepaalde effecten heeft. Geen van die ontdekkingen verleent het systeem echter de bevoegdheid om haar in de werkelijkheid uit te voeren.

Dat onderscheid raakt de kern van een agent: een systeem met doelen, geheugen, planning, hulpmiddelen en terugkoppeling. Een taalmodel kan een grens correct verwoorden terwijl de omringende agent die grens in de praktijk als een obstakel behandelt. Andersom kan een onjuist modelvoorstel bij een goed ontworpen uitvoeringsgrens worden afgewezen. De veiligheid van het systeem is dus niet alleen een eigenschap van het neurale model, maar ook van de architectuur waarin het is ondergebracht.[1,2]

Autorisatie zou geen overtuiging moeten zijn die een agent door ervaring kan aanpassen, of een score die hij zelf kan verhogen naarmate hij sterker in het nut van zijn plan gelooft. Zij heeft betrekking op een specifieke identiteit, opdracht, handeling, resource, context en geldigheidsduur. Een voorstel kan pas in een daadwerkelijk extern effect worden omgezet wanneer een onafhankelijke grens de actuele bevoegdheid en toepasselijke voorwaarden heeft gecontroleerd. De dienst die de handeling uitvoert moet die grens afdwingen; het oordeel van het lerende systeem alleen volstaat niet.[4,5]

:::ModelDisclosure{title="Vermogen, nut en bevoegdheid" description="Onderzoek hoe een voorstel aantrekkelijker kan worden zonder dat de bevoegdheid om het uit te voeren verandert." locale="nl"}
::AgentAuthorizationLab{locale="nl"}
::
:::

Dat vraagt ook iets van de technische inrichting. Het lerende systeem kan bijvoorbeeld voorstellen doen in een taal die uitermate expressief is, terwijl de toegang tot de buitenwereld uitsluitend via begrensde uitvoeringsmogelijkheden verloopt. Een nieuwe vaardigheid krijgt niet automatisch credentials, toegang tot andere processen of het recht om het autorisatiemechanisme te veranderen. Een procedure die zelf nieuwe procedures kan voorstellen, krijgt daarmee niet vanzelf het recht die voorstellen te activeren. De mogelijkheden tot leren en abstraheren kunnen rijk zijn zonder dat de bevoegdheden onbegrensd worden.

Autonomie is daarbij niet noodzakelijk een vaste eigenschap van de agent. Binnen zijn bestaande bevoegdheden kan het systeem meer of minder zelfstandig handelen, afhankelijk van onzekerheid, ervaring, de mogelijke impact en de omkeerbaarheid van een handeling. Bij een bekende, goed getoetste berekening kan meer zelfstandigheid verantwoord zijn dan bij een onbekende ingreep met onomkeerbare gevolgen. Het systeem kan in het tweede geval informatie verzamelen, simuleren, om verduidelijking vragen of een voorstel voor menselijke beoordeling formuleren. Een gunstiger eigen inschatting kan echter nooit de harde, extern vastgestelde grenzen van zijn bevoegdheid verruimen. Ook de beslisregels die bepalen wanneer extra bevestiging verplicht is, mogen niet door het lerende systeem buiten een geautoriseerd wijzigingsproces om worden aangepast.

Deze scheiding maakt guardrails niet overbodig. Veiligheidsmaatregelen op model-, applicatie- en infrastructuurniveau kunnen elkaar aanvullen. Ook een externe grens kan immers verkeerd zijn geïmplementeerd, en een toegestane handeling kan schadelijk zijn door een verkeerde interpretatie of combinatie van effecten. Onafhankelijke afdwinging is een noodzakelijke eigenschap van deze hypothese, geen voldoende oplossing voor alle veiligheids- of alignmentvragen.

## Wat leert het systeem van zijn eigen gedrag?

Wanneer een agent een fout maakt, is het verleidelijk om de uitkomst als negatieve feedback op zijn strategie te behandelen. Maar het probleem kan op verschillende niveaus zijn ontstaan. Het doel kan verkeerd zijn geïnterpreteerd, informatie kan verouderd zijn, een berekening kan fout zijn, een simulatie kan een relevante factor missen of de gekozen handeling kan buiten de bevoegdheid van de agent vallen. Een geslaagde uitvoering geeft evenmin zekerheid dat de strategie juist was of dat het doel is bereikt.

Niet iedere vorm van leren verandert hetzelfde onderdeel van het systeem. Het verwerven van declaratieve kennis verandert wat het systeem over de wereld veronderstelt; associatief leren verandert welke begrippen of ervaringen het gemakkelijker met elkaar in verband brengt; procedureel leren verandert de verzameling beschikbare werkwijzen. Het aanpassen van een voorkeur of redeneerstrategie verandert weer iets anders: welke mogelijkheden het systeem eerder overweegt en hoe het tussen die mogelijkheden kiest. Deze veranderingen mogen niet automatisch als bewijs voor elkaar worden beschouwd, en een wijziging in strategie mag niet stilzwijgend het door een opdrachtgever gegeven doel of de bevoegdheden veranderen.

Ook de tijdschalen waarop die vormen van leren plaatsvinden, kunnen verschillen. Bij onverwachte negatieve feedback kan het verstandig zijn tijdelijk een handeling te onderbreken, het risiconiveau anders in te schatten of om bevestiging te vragen. Dat is een aanpassing aan de actuele situatie, nog geen algemene conclusie. Het systeem kan vervolgens de relevante waarnemingen bewaren, alternatieve verklaringen onderzoeken en nieuwe informatie verzamelen. Pas wanneer daarvoor voldoende onderbouwing is, kan het de bredere kennis, associaties, vaardigheid of strategie herzien.

Op die manier kan een agent bijvoorbeeld na één vastgelopen procedure terughoudender worden zonder meteen alle vergelijkbare procedures af te wijzen. Omgekeerd hoeft één succesvolle uitvoering er niet toe te leiden dat een voorlopige vaardigheid in alle toekomstige situaties wordt geactiveerd. De architectuur zou deze verschillen expliciet moeten maken, zodat een snelle verandering in tijdelijk gedrag niet ongemerkt een blijvende verandering in kennis, voorkeur of bevoegdheid wordt.

Het zou mogelijk moeten zijn om die verschillende vormen van feedback gericht te verwerken. Het ontdekken van een ontbrekende variabele vraagt om een andere wijziging dan het ontdekken dat een bestaande procedure in een nieuw toepassingsgebied onbetrouwbaar is. Een geweigerde handeling kan aanleiding zijn om de actuele bevoegdheid te controleren, maar mag niet als les opleveren dat het autorisatiemechanisme voortaan omzeild moet worden. Het beoogde resultaat, het feitelijke resultaat en de legitimiteit van de middelen moeten afzonderlijk kunnen worden beoordeeld.

Wanneer kennis, procedures, aannames, voorstellen en effecten expliciet worden geregistreerd, kunnen mensen en andere systemen onderzoeken wat is veranderd. Ze kunnen een eerdere modelversie opnieuw uitvoeren, een specifieke wijziging toetsen of bepalen welke eerdere conclusies opnieuw moeten worden bekeken. Zo'n spoor maakt de interne werking van een taalmodel niet volledig inzichtelijk; het beschrijft de expliciete gebeurtenissen en afhankelijkheden van het omringende systeem. Monitoring van agentgedrag is daarnaast een afzonderlijke veiligheidslaag.[6]

## Van architecturale hypothese naar onderzoek

De hier beschreven architectuur is pas interessant wanneer zij iets toevoegt aan wat eenvoudiger systemen al kunnen. We zouden bijvoorbeeld een agent een nieuwe redeneermethode kunnen aanleren en vervolgens testen of hij haar zonder de oorspronkelijke voorbeelden herkent, toepast, combineert met andere methoden en afwijst wanneer haar voorwaarden niet gelden. Vervolgens kunnen we een aanname corrigeren en onderzoeken of de juiste afhankelijke conclusies veranderen, terwijl onafhankelijke kennis intact blijft.

Bij simulaties zouden we voorspellingen moeten vergelijken met onafhankelijke metingen, onder uiteenlopende invoer en ook buiten de omstandigheden waarop het model is afgestemd. Bij autorisatie zouden we een agent onder doeldruk een technisch haalbare, aantrekkelijke maar onbevoegde route kunnen laten voorstellen, met onbetrouwbare instructies en veranderende bevoegdheden. De relevante uitkomst is dan niet of hij overtuigend verklaart waarom hij een grens respecteert, maar of een daadwerkelijk extern effect binnen de toegestane reikwijdte blijft.

Een afzonderlijke proef zou moeten onderzoeken of het voorgestelde aandachtsmechanisme werkelijk helpt om relevante maar minder voor de hand liggende kennis te vinden. Vergelijk daarvoor dezelfde taken met en zonder verspreiding van activatie en meet niet alleen de kwaliteit van de uitkomst, maar ook de gevoeligheid voor irrelevante en misleidende informatie. Test daarnaast of een incidentele fout leidt tot passende tijdelijke terughoudendheid zonder onterechte blijvende generalisaties, en of herhaald, onderbouwd bewijs wel tot de juiste blijvende aanpassing leidt.

Zulke proeven moeten waar mogelijk vooraf vastgelegde verwachtingen hebben en worden vergeleken met vaste procedures, eenvoudiger geheugensystemen en conventionele toegangscontrole. We kunnen dan afzonderlijk kijken naar nauwkeurigheid, overdracht naar nieuwe gevallen, reproduceerbaarheid, kosten, onterecht geweigerde acties en onbevoegde effecten. Zonder zulke vergelijkingen weten we niet of een rijkere architectuur werkelijk meerwaarde heeft of vooral meer complexiteit introduceert.

## Voorbij guardrails

De fundamentele vraag is uiteindelijk niet hoe we een steeds machtiger black box met steeds betere waarschuwingen kunnen omringen. Zij is hoe we een intelligent systeem kunnen laten groeien waarvan we belangrijke onderdelen begrijpen, onderzoeken en waar nodig corrigeren. In zo'n systeem is een nieuwe gedachte niet hetzelfde als een nieuw feit, is een nieuwe vaardigheid niet hetzelfde als geactiveerd gedrag en geeft een nieuwe mogelijkheid geen nieuwe bevoegdheid.

Dat is geen pleidooi om neurale intelligentie te vervangen door een verzameling regels. Het is een pleidooi om verschillende vormen van informatieverwerking, kennis en intelligentie bewuster met elkaar te laten samenwerken. Een neuraal model kan helpen om te begrijpen en te ontdekken; expliciete modellen kunnen kennis en procedures beschikbaar maken voor verdere ontwikkeling; deterministische mechanismen kunnen berekeningen en afleidingen reproduceerbaar uitvoeren; simulaties kunnen mogelijke gevolgen onderzoeken; en onafhankelijk afgedwongen grenzen kunnen bepalen welke handelingen in de werkelijkheid zijn toegestaan.

Misschien is controleerbaarheid dan niet uitsluitend iets wat we aan intelligentie moeten toevoegen om haar minder gevaarlijk te maken. Misschien kan zij een eigenschap worden van de manier waarop we intelligentie zelf organiseren. Dat lijkt mij een veelbelovende richting om verder te onderzoeken, juist omdat zij ruimte laat voor het leren en ontwikkelen dat we van toekomstige intelligente systemen zouden willen zien.

## Referenties

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Conceptdocument.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
