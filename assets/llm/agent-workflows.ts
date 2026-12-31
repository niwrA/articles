export const workflowRoles = {
  person: { label: 'Mens', analogy: 'Doel en toestemming', color: '#a06a33' },
  harness: { label: 'Regie', analogy: 'Harness / uitvoeringssoftware', color: '#366c67' },
  model: { label: 'Brein', analogy: 'Taalmodel (LLM)', color: '#475a9b' },
  tool: { label: 'Gereedschap', analogy: 'Digitale zintuigen en handen', color: '#92702d' },
  memory: { label: 'Geheugen', analogy: 'Bestanden en externe opslag', color: '#526b45' },
  specialist: { label: 'Specialist', analogy: 'Ander model of agent', color: '#795b91' }
} as const

export type WorkflowRole = keyof typeof workflowRoles
export interface WorkflowStep {
  from: WorkflowRole
  to: WorkflowRole
  title: string
  detail: string
  input: string
  output: string
}
export interface WorkflowExample {
  id: string
  label: string
  subtitle: string
  prompt: string
  insight: string
  steps: WorkflowStep[]
  alternative: { label: string; at: number; steps: WorkflowStep[] }
}
const s = (from: WorkflowRole, to: WorkflowRole, title: string, detail: string, input: string, output: string): WorkflowStep => ({ from, to, title, detail, input, output })
const intake = (prompt: string) => s('person', 'harness', 'De opdracht komt binnen', 'De mens bepaalt wat er moet gebeuren. De applicatie ontvangt de vraag en maakt een taak aan; het taalmodel heeft nog niets uitgevoerd.', prompt, 'Een nieuwe taak, met een doel en beschikbare context.')
const context = (tools: string) => s('harness', 'model', 'De regie legt de taak aan het brein voor', 'De harness voegt relevante context, instructies en een beschrijving van toegestane hulpmiddelen toe aan de modelaanroep.', tools, 'Een modelprompt: doel, context, mogelijke toolaanroepen en grenzen.')
const reply = (result: string) => s('harness', 'person', 'Het resultaat bereikt de gebruiker', 'De regie geeft het antwoord, de beschikbare bewijsstukken of het bestand door. Een geslaagde uitvoering wordt niet uitsluitend afgeleid uit wat het model zegt.', result, 'De gebruiker kan het resultaat bekijken en zo nodig reageren.')
const noTool = (missing: string, consequence: string) => s('harness', 'model', 'De benodigde mogelijkheid ontbreekt', 'De uitvoeringssoftware stelt vast dat de aangevraagde tool niet beschikbaar of niet toegestaan is. De handeling wordt niet uitgevoerd.', missing, consequence)

export const agentWorkflowExamples: WorkflowExample[] = [
  {
    id: 'appointment', label: 'Afspraak maken', subtitle: 'Agenda en toestemming', prompt: 'Zoek een vrij moment voor een afspraak en zet die na mijn akkoord in de agenda.',
    insight: 'Het brein kiest een geschikt moment; de agenda-integratie leest en schrijft de agenda. Alleen de toegestane toolaanroep maakt de afspraak echt.',
    steps: [
      intake('Zoek een vrij moment voor een afspraak en zet die na mijn akkoord in de agenda.'),
      context('Beschikbare agenda-integratie; toestemming voor lezen, schrijven pas na akkoord.'),
      s('model','harness','Het brein vraagt om beschikbaarheid','Het model interpreteert de opdracht en stelt een gestructureerde aanroep voor. Het bedenkt niet zelf welke tijden nog vrij zijn.','Doel, gewenste duur en agenda-toolbeschrijving.','Verzoek: lees vrije en bezette tijdvakken.'),
      s('harness','tool','De regie laat de agenda raadplegen','De harness controleert de leesrechten en roept de agenda-API aan.','Datumbereik en toegestane agenda.','Een geautoriseerd leesverzoek.'),
      s('tool','harness','De agenda levert waarnemingen','De agenda-API haalt de werkelijke beschikbaarheid op. Het resultaat is externe informatie en geen antwoord uit de modelgewichten.','Agenda-items binnen het bereik.','Fictief voorbeeld: dinsdag 14.00 en woensdag 10.00 vrij.'),
      s('harness','model','Het brein vergelijkt de opties','De regie voegt de beschikbare tijdvakken toe aan een nieuwe modelaanroep. Het model kan rekening houden met de gewenste duur en voorkeuren.','Beschikbare tijden en voorkeuren.','Een voorstel: dinsdag om 14.00.'),
      s('harness','person','De regie vraagt om akkoord','Een voorgesteld tijdvak wordt nog niet automatisch een afspraak. De harness organiseert de expliciete bevestiging.','Voorstel van het model.','Dinsdag 14.00 vastleggen?'),
      s('person','harness','De mens bevestigt','De gebruiker geeft toestemming voor deze specifieke afspraak. De regie registreert het akkoord.','Akkoord met tijd, duur en eventuele genodigden.','Toestemming voor de aangevraagde schrijfhandeling.'),
      s('harness','tool','De afspraak wordt aangemaakt','Nu pas roept de regie de schrijffunctie van de agenda aan, met gecontroleerde argumenten.','Goedgekeurde afspraakgegevens.','Verzoek aan de agenda-API om de afspraak op te slaan.'),
      s('tool','harness','De agenda bevestigt de uitvoering','De agenda geeft een gebeurtenis-ID en status terug. De regie kan ook controleren of het opgeslagen tijdstip klopt.','Resultaat van de schrijfaanroep.','Afspraak opgeslagen; gecontroleerd tijdstip en gebeurtenis-ID.'),
      reply('Bevestiging met tijdstip en agendaresultaat.')
    ],
    alternative: { label: 'Geen akkoord', at: 7, steps: [
      s('person','harness','De gebruiker geeft geen akkoord','De gebruiker wil het voorgestelde moment niet vastleggen. De regie laat geen schrijfaanroep toe.','Afwijzing van het voorstel.','De agenda blijft ongewijzigd.'),
      reply('Het voorstel is niet vastgelegd. De gebruiker kan een ander moment kiezen.')
    ] }
  },
  {
    id: 'web', label: 'Actuele informatie zoeken', subtitle: 'Zoekmachine, pagina’s en bronnen', prompt: 'Zoek uit wat er vandaag over een onderwerp is aangekondigd en vat de actuele informatie samen met bronnen.',
    insight: 'De zoekmachine en browser maken actuele informatie waarneembaar. Het brein selecteert, vergelijkt en formuleert; samenvatting is niet hetzelfde als onafhankelijke verificatie.',
    steps: [
      intake('Zoek uit wat er vandaag over een onderwerp is aangekondigd en vat de actuele informatie samen met bronnen.'),
      context('Actuele datum, beschikbare zoektool en webpagina-lezer, verzoek om bronvermelding.'),
      s('model','harness','Het brein formuleert zoekvragen','Het taalmodel herkent dat actuele feiten nodig zijn. Het kan zoektermen kiezen, varianten bedenken en bepalen welke bronnen relevant lijken.','Onderwerp, datum en gewenste informatie.','Een of meerdere gerichte zoekopdrachten.'),
      s('harness','tool','De regie start een internetzoekactie','De harness valideert de zoekaanroep. Een zoekdienst doorzoekt een index; een afzonderlijke zoektool kan ook actuele databronnen raadplegen.','Zoektermen en eventuele datumfilters.','Een uitgevoerd zoekverzoek.'),
      s('tool','harness','De zoekdienst levert resultaten','De zoekdienst retourneert bijvoorbeeld titels, links, fragmenten en beschikbare datuminformatie. Een zoekfragment is nog niet noodzakelijk de volledige bron.','Resultaten uit de zoekindex.','Een lijst met kandidaatbronnen en links.'),
      s('harness','model','Het brein kiest bronnen om te openen','De regie geeft de resultaten door; het model kiest relevante bronnen, bijvoorbeeld een oorspronkelijke publicatie en een onafhankelijke bron.','Titels, fragmenten en links.','Verzoek om geselecteerde pagina’s op te halen.'),
      s('harness','tool','Webpagina’s worden opgehaald en gelezen','Een browser- of ophaaltool opent de pagina’s, verwerkt beschikbare tekst en kan relevante passages selecteren. Sommige pagina’s zijn niet toegankelijk of bevatten verouderde informatie.','Geselecteerde links.','Pagina-inhoud, vindplaats, publicatiedatum en eventuele toegangsfouten.'),
      s('harness','specialist','Een extra model kan lange teksten verwerken','Bij veel of lange bronnen kan de regie tekst in delen aan een extra model of agent geven om relevante informatie te vinden of samen te vatten. Dit is een mogelijke optimalisatie, geen vaste stap in elk systeem.','Geselecteerde passages met bronlabels.','Opdracht om relevante uitspraken en vindplaatsen te verzamelen.'),
      s('specialist','harness','De specialist levert bevindingen terug','De specialist geeft een gestructureerde samenvatting met de oorspronkelijke bronverwijzingen terug. De regie bewaart de traceerbare koppeling met de pagina-inhoud.','Verwerkte tekstfragmenten.','Bevindingen per bron, inclusief onzekerheden en vindplaatsen.'),
      s('harness','model','Het brein vergelijkt de bevindingen','Het primaire model krijgt de relevante broninhoud, data en eventueel de samenvattingen. Het kan verschillen herkennen, extra zoekvragen formuleren en onzekerheid toelichten.','Broninhoud, samenvattingen, links en publicatiedata.','Een antwoord dat de bronnen aan de beweringen koppelt.'),
      reply('Samenvatting met bronlinks, datum en eventuele openstaande onzekerheden.')
    ],
    alternative: { label: 'Geen internettoegang', at: 3, steps: [
      noTool('Geen toegestane zoek- of webtool.','Er is geen actuele internetinformatie opgehaald.'),
      s('model','harness','Het brein meldt de beperking','Het model kan algemene achtergrondkennis uitleggen, maar mag niet doen alsof het het actuele nieuws gecontroleerd heeft.','Geen actuele bronnen.','Een gekwalificeerd antwoord of verzoek om een bron aan te leveren.'),
      reply('Actuele feiten konden niet worden geverifieerd; algemene uitleg of een verzoek om bronnen.')
    ] }
  },
  {
    id: 'pdf', label: 'PDF-document maken', subtitle: 'Inhoud, vormgeving en rendering', prompt: 'Maak een verzorgd PDF-document met een overzicht van onze afspraken.',
    insight: 'Het model bedenkt en redigeert de inhoud; code of documentsoftware zet die om naar een echt PDF-bestand. Rendering en controle zijn aparte handelingen.',
    steps: [
      intake('Maak een verzorgd PDF-document met een overzicht van onze afspraken.'),
      context('Aangeleverde afspraken, gewenste opmaak, document- en bestandsfuncties.'),
      s('model','harness','Het brein werkt de inhoud uit','Het model maakt een structuur en schrijft de tekst. Het kan een documentbeschrijving, opmaakopdrachten of code genereren, maar dat is nog geen PDF-bestand.','Afspraken, publiek en gewenste opmaak.','Ontwerp met hoofdstukken, tekst en opmaak.'),
      s('harness','tool','Documentsoftware krijgt de opdracht','De harness geeft de inhoud en opmaak door aan bijvoorbeeld een documentbibliotheek of een HTML-naar-PDF-renderer.','Documentstructuur, lettertypes en pagina-instellingen.','Gecontroleerde renderopdracht.'),
      s('tool','harness','De renderer maakt een PDF','De software berekent regels, paginaovergangen en grafische elementen en schrijft het binaire bestand.','Renderopdracht en beschikbare assets.','Een PDF-bestand met een bestandspad en paginagegevens.'),
      s('harness','tool','De regie laat het resultaat inspecteren','De regie kan PDF-tekst extraheren en pagina’s als afbeeldingen renderen om te controleren of inhoud ontbreekt, buiten de pagina valt of verkeerd is afgebroken.','Het gegenereerde PDF-bestand.','Paginabeelden en technische controle-uitkomsten.'),
      s('harness','model','Het brein beoordeelt het resultaat','Het model krijgt de controle-informatie en eventueel paginabeelden. Het kan een correctie voorstellen; daarna kan de regie opnieuw laten renderen.','Gerenderde pagina’s, tekst en mogelijke fouten.','Een beoordeling of een verzoek om een nieuwe versie.'),
      s('harness','memory','De definitieve versie wordt opgeslagen','Een bestandsdienst bewaart de gecontroleerde PDF en geeft een verwijzing terug. De opslag is iets anders dan het geheugen in de modelgewichten.','Gecontroleerd PDF-bestand.','Een opgeslagen bestand met een bruikbare downloadverwijzing.'),
      reply('Een downloadbaar PDF-document; eventuele resterende beperkingen worden vermeld.')
    ],
    alternative: { label: 'Geen PDF-renderer', at: 3, steps: [
      noTool('Er is geen werkende PDF-renderfunctie.','Er kan geen echt PDF-bestand worden aangemaakt.'),
      reply('De opgestelde tekst en structuur worden teruggegeven; er is geen PDF gemaakt.')
    ] }
  },
  {
    id: 'spreadsheet', label: 'Gegevens analyseren', subtitle: 'Spreadsheet en rekenfunctie', prompt: 'Analyseer mijn spreadsheet en vergelijk de totalen en opvallende verschillen.',
    insight: 'De inhoud van het spreadsheet is externe informatie. Een rekenprogramma kan de exacte numerieke berekeningen uitvoeren; het brein legt uit wat de cijfers betekenen.',
    steps: [
      intake('Analyseer mijn spreadsheet en vergelijk de totalen en opvallende verschillen.'),
      context('Aangeleverd bestand en toegestane spreadsheet- en rekenfuncties.'),
      s('model','harness','Het brein stelt de analysemethode voor','Het model bepaalt welke tabellen en grootheden nodig zijn en vraagt om de werkelijke gegevens.','Vraag en bestandsreferentie.','Verzoek om structuur, kolomnamen, gegevenstypen en relevante waarden te lezen.'),
      s('harness','tool','De spreadsheet wordt ingelezen','Een spreadsheetbibliotheek leest de cellen en formule-uitkomsten uit, voor zover die beschikbaar zijn.','Toegestaan bestand.','Tabellen plus informatie over ontbrekende of ongeldige waarden.'),
      s('harness','model','De regie levert gestructureerde gegevens aan','Het model krijgt een overzicht van de inhoud en kan bepalen welke vergelijkingen zinvol zijn.','Kolommen, eenheden en datakwaliteit.','Een plan voor totalen en vergelijkingen met expliciete aannames.'),
      s('harness','tool','Het rekenprogramma voert de analyse uit','Een rekenfunctie of script berekent de totalen en verschillen. De software kan de berekeningen reproduceerbaar en controleerbaar maken.','Geselecteerde gegevens en berekeningsregels.','Berekende cijfers, foutmeldingen en eventuele grafieken.'),
      s('harness','model','Het brein interpreteert de uitkomsten','Het model schrijft een begrijpelijke toelichting op de berekende resultaten, controleert of uitspraken aansluiten bij de cijfers en vermeldt onzekerheden.','Resultaten, eenheden en datakwaliteit.','Conclusies met onderbouwde vergelijkingen.'),
      reply('Een analyse met de berekende totalen, verschillen en relevante beperkingen.')
    ],
    alternative: { label: 'Bestand niet beschikbaar', at: 3, steps: [
      noTool('Het bestand is niet aangeleverd of niet leesbaar.','Er zijn geen gegevens opgehaald of berekend.'),
      reply('Verzoek om het spreadsheet aan te leveren of toegang te geven; geen verzonnen cijfers.')
    ] }
  },
  {
    id: 'code', label: 'Software aanpassen', subtitle: 'Repository, wijzigingen en tests', prompt: 'Zoek de oorzaak van een softwarefout, pas de code aan en test de oplossing.',
    insight: 'Het LLM kan code begrijpen en wijzigingen voorstellen. De editor, compiler, testomgeving en versiebeheer leveren de uitvoerbare wijzigingen en het controleerbare bewijs.',
    steps: [
      intake('Zoek de oorzaak van een softwarefout, pas de code aan en test de oplossing.'),
      context('Repository, taakomschrijving, beperkte schrijf- en uitvoeringsrechten.'),
      s('model','harness','Het brein kiest een eerste onderzoek','Het model redeneert over mogelijke oorzaken en vraagt om relevante bronbestanden en logs. Het hoeft de juiste oorzaak nog niet te kennen.','Foutmelding en projectcontext.','Verzoek om relevante code en testinformatie.'),
      s('harness','tool','De repository en logs worden gelezen','De regie gebruikt toegestane leesfuncties om de actuele bestanden, geschiedenis en foutmeldingen op te halen.','Bestandspaden, zoekopdracht en logreferenties.','Werkelijke codefragmenten en test- of runtime-uitvoer.'),
      s('harness','model','Het brein formuleert een gerichte wijziging','Het model gebruikt de observaties om een hypothese te vormen en een patch met een testvoorstel te genereren.','Code, logs en projectregels.','Een concrete patch en testopdracht.'),
      s('harness','tool','De editor past de code aan','De uitvoeringssoftware controleert de schrijfbevoegdheid en past de patch toe in een werkruimte of branch.','Goedgekeurde patch.','Gewijzigde bestanden en een controleerbaar verschil.'),
      s('harness','tool','Compiler en tests controleren de code','De regie start de relevante build en tests in de beschikbare omgeving. De testsoftware bepaalt de feitelijke uitkomsten.','De gewijzigde code en testopdracht.','Testresultaten, foutmeldingen en exitstatus.'),
      s('harness','model','Het brein evalueert de testresultaten','Het model analyseert wat de tests wel en niet bewijzen. Bij een fout kan het een nieuwe wijziging voorstellen; bij succes kan het de oplossing onderbouwen.','Build- en testresultaten.','Samenvatting van de wijziging, bewijs en openstaande risico’s.'),
      reply('De uitgevoerde wijzigingen en teststatus; eventuele review of publicatie volgt afzonderlijk.')
    ],
    alternative: { label: 'Geen schrijfrechten', at: 5, steps: [
      noTool('De repository is alleen-lezen.','De patch is niet toegepast; er is geen gewijzigde code getest.'),
      reply('De bevindingen en voorgestelde patch, met de expliciete melding dat de uitvoering nog moet plaatsvinden.')
    ] }
  },
  {
    id: 'image', label: 'Illustratie maken', subtitle: 'Een ander generatief model', prompt: 'Maak een illustratie bij een artikel over taalmodellen.',
    insight: 'Een beeldmodel kan de pixels genereren. Het taalmodel vertaalt de bedoeling naar een opdracht, beoordeelt zo nodig het resultaat en werkt samen met de rest van het systeem.',
    steps: [
      intake('Maak een illustratie bij een artikel over taalmodellen.'),
      context('Artikelcontext, gewenste stijl en beschikbare beeldgeneratiefunctie.'),
      s('model','harness','Het brein vertaalt de bedoeling naar een beeldopdracht','Het model kan compositie, stijl en relevante kenmerken beschrijven en een passende opdracht maken.','Thema, doel en visuele eisen.','Een concrete beeldprompt.'),
      s('harness','specialist','De regie roept een beeldmodel aan','De uitvoeringssoftware stuurt de beeldprompt naar een specifiek beeldgeneratiemodel met de gekozen instellingen.','Beeldprompt en uitvoerformaat.','Een opdracht aan het beeldgeneratiemodel.'),
      s('specialist','harness','Het beeldmodel genereert de afbeelding','Het gespecialiseerde model produceert de afbeelding. Dit is geen rechtstreeks resultaat van de teksttoken-uitvoer van het primaire LLM.','Beeldopdracht.','Een gegenereerde afbeelding.'),
      s('harness','model','Het resultaat wordt aan het brein teruggegeven','Als visuele invoer beschikbaar is kan het LLM het beeld bijvoorbeeld op inhoud en samenstelling beoordelen. Anders kan een mens of andere controlefunctie dat doen.','Afbeelding, oorspronkelijke opdracht en eventuele controle-informatie.','Een beoordeling of verzoek om een nieuwe versie.'),
      s('harness','memory','De gekozen afbeelding wordt opgeslagen','De regie bewaart het beeldbestand en geeft een verwijzing terug.','Gekozen beeld en metadata.','Een opgeslagen afbeelding voor gebruik in het artikel.'),
      reply('De afbeelding, eventueel met een toelichting op keuzes en beperkingen.')
    ],
    alternative: { label: 'Geen beeldmodel', at: 3, steps: [
      noTool('Er is geen beeldgeneratiemodel beschikbaar.','Er zijn geen pixels gegenereerd.'),
      reply('Een bruikbare beeldbeschrijving, maar geen claim dat een afbeelding is gemaakt.')
    ] }
  },
  {
    id: 'memory', label: 'Iets onthouden', subtitle: 'Extern geheugen en een volgende sessie', prompt: 'Onthoud dat ik bij rapporten een feitelijke, wetenschappelijke stijl wil.',
    insight: 'De voorkeur hoeft niet in de modelgewichten terecht te komen. De applicatie kan haar met toestemming bewaren en later weer aan hetzelfde of een ander model aanbieden.',
    steps: [
      intake('Onthoud dat ik bij rapporten een feitelijke, wetenschappelijke stijl wil.'),
      context('Voorkeur van de gebruiker en een beschikbare geheugenfunctie.'),
      s('model','harness','Het brein herkent een duurzame voorkeur','Het model interpreteert de vraag als een wens om een specifieke voorkeur te bewaren en kan een gestructureerd geheugenverzoek formuleren.','De expliciet uitgesproken voorkeur.','Verzoek om een gebruikersvoorkeur op te slaan.'),
      s('harness','memory','De regie slaat het gegeven op','De applicatie controleert of bewaren is toegestaan en schrijft het gegeven naar externe opslag. Er vindt geen wijziging van de modelgewichten plaats.','Toegestane voorkeur en gebruikersidentiteit.','Een opgeslagen geheugenrecord.'),
      s('memory','harness','Het geheugensysteem bevestigt opslag','Het geheugensysteem rapporteert of opslag is gelukt.','Resultaat van opslaan.','Bevestiging of foutmelding.'),
      s('person','harness','Later begint een nieuwe taak','In een volgende sessie vraagt de gebruiker om een rapport; de modelaanroep hoeft de oude conversatie niet te bevatten.','Een nieuwe rapportopdracht.','Een nieuwe taak waarvoor relevante voorkeuren kunnen worden opgehaald.'),
      s('harness','memory','De regie vraagt relevante herinneringen op','De opslag- of zoekfunctie selecteert gegevens die bij de nieuwe taak en de gebruiker passen, volgens de ingestelde regels.','Nieuwe taak, toegestane geheugenzoekopdracht.','De eerder opgeslagen stijlvoorkeur.'),
      s('harness','model','Het brein krijgt de voorkeur opnieuw als context','De applicatie geeft de voorkeur aan het model mee. Het model kan zijn nieuwe antwoord daarop afstemmen zonder opnieuw te zijn opgeleid.','Rapportopdracht en opgehaalde voorkeur.','Een rapport dat rekening houdt met de voorkeur.'),
      reply('Een rapport in de gewenste stijl; het geheugen en de modelgewichten blijven onderscheiden.')
    ],
    alternative: { label: 'Geheugen uitgeschakeld', at: 3, steps: [
      noTool('Duurzame geheugenopslag is niet beschikbaar of niet toegestaan.','De voorkeur is niet permanent opgeslagen.'),
      reply('De voorkeur kan tijdens deze conversatie wel worden gebruikt, maar wordt niet gegarandeerd onthouden in een volgende sessie.')
    ] }
  },
  {
    id: 'research', label: 'Onderzoek met een team', subtitle: 'Delegatie en onafhankelijke controle', prompt: 'Onderzoek een complexe vraag en laat de bevindingen door verschillende agents controleren.',
    insight: 'Meerdere agents maken afzonderlijke modelaanroepen, wisselen expliciete resultaten uit en kunnen gespecialiseerd werk verdelen. Ze delen niet automatisch elkaars interne toestanden.',
    steps: [
      intake('Onderzoek een complexe vraag en laat de bevindingen door verschillende agents controleren.'),
      context('Onderzoeksvraag, beschikbare bronnen, toegestane specialisten en kwaliteitscriteria.'),
      s('model','harness','De coördinerende agent verdeelt het werk','Het model stelt afgebakende onderzoekstaken voor, bijvoorbeeld primaire bronnen vinden, argumenten toetsen en tegenbewijs zoeken.','Onderzoeksvraag en gewenste betrouwbaarheid.','Taakomschrijvingen met beoogde resultaten.'),
      s('harness','specialist','De regie start gespecialiseerde opdrachten','De harness kan meerdere afzonderlijke modelaanroepen of agentloops organiseren. Iedere specialist krijgt eigen instructies, context en toegestane tools.','Deeltaken en toegangsgrenzen.','Meerdere afgebakende opdrachten.'),
      s('specialist','harness','Specialisten onderzoeken en rapporteren','De specialisten gebruiken hun eigen context en eventuele hulpmiddelen om resultaten te verzamelen. Ze geven bevindingen, bronnen en onzekerheden terug.','Afgebakende onderzoeksvragen.','Meerdere deelresultaten met bronverwijzingen.'),
      s('harness','memory','Gedeelde resultaten worden vastgelegd','De regie kan deelresultaten in een gedeelde werkruimte bewaren, zodat andere agents de informatie kunnen terugvinden.','Deelresultaten en metadata.','Een gedeelde, traceerbare onderzoekstoestand.'),
      s('harness','model','Het brein integreert de resultaten','De coördinerende agent ontvangt de rapportages en maakt een samenhangende synthese. Het kan tegenstrijdigheden signaleren en extra onderzoek aanvragen.','Deelresultaten, broninformatie en onzekerheden.','Conceptonderzoek met open vragen.'),
      s('harness','specialist','De regie vraagt een afzonderlijke controle','Een reviewer krijgt een afgebakende controleopdracht en toegang tot de relevante bewijzen. De reviewer kan een ander model, een test of een mens zijn.','Concept, bronnen en acceptatiecriteria.','Beoordeling met bevestigingen, afwijkingen en ontbrekend bewijs.'),
      s('harness','model','Het brein verwerkt de beoordeling','Het coördinerende model gebruikt de beoordeling om de synthese te corrigeren en de resterende onzekerheden duidelijk te maken.','Beoordeling en eventuele aanvullingen.','Een herzien onderzoeksresultaat.'),
      reply('Het geïntegreerde onderzoek met bronnen, controles en expliciete beperkingen.')
    ],
    alternative: { label: 'Geen extra agents', at: 3, steps: [
      noTool('Er zijn geen aanvullende agents beschikbaar.','De deeltaken zijn niet zelfstandig aan andere agents toegewezen.'),
      s('model','harness','Het brein kiest een beperktere aanpak','Het primaire model kan de vraag zelf ontleden en, als tools beschikbaar zijn, eigen deelanalyses uitvoeren. Dat is geen onafhankelijke multi-agentcontrole.','Onderzoeksvraag en beschikbare mogelijkheden.','Een aangepaste aanpak met minder onafhankelijke toetsing.'),
      reply('Een onderzoek met expliciete melding dat de tweede, onafhankelijke agentcontrole ontbreekt.')
    ] }
  }
]

export function workflowSteps(example: WorkflowExample, alternative = false): WorkflowStep[] {
  return alternative ? [...example.steps.slice(0, example.alternative.at), ...example.alternative.steps] : example.steps
}
