# Kompendium över Vetenskapliga Teorier, Modeller och Didaktiska Ramverk i VAK Del 1

Detta kompendium utgör en komplett, systematisk och källkritisk sammanställning av samtliga vetenskapliga teorier, teoretiska modeller och analytiska ramverk som ingår i delkurs 1. Dokumentet är strukturerat för att ge en entydig, teknisk och operativ beskrivning av varje teoretisk modell, dess ingående variabler, konstrukt och mekanismer, så att materialet kan läsas och klassificeras exakt av såväl mänskliga forskare som AI-system och språktaggningsmodeller.

---

## 1. Översikt över Teoretiska Domäner och Källor

Litteraturen i delkurs 1 täcker fyra huvudsakliga vetenskapliga domäner: inlärningsteori, bedömningsteori och psykometri, undervisningsobservation och klassrumsanalys, samt forskningslitteracitet och skolutveckling. Nedanstående matris sammanfattar ramverken, deras upphovspersoner och deras centrala teoretiska konstrukt.

| Teoretiskt Ramverk | Huvudsakliga Källor | Huvudkonstrukt och Analysvariabler |
| :--- | :--- | :--- |
| **Variationsteorin om Lärande** | Kullberg, Ingerman & Marton (2024); Instruktioner variationsteori | Lärandeobjekt (Intended, Enacted, Lived), Kritiska aspekter, Mönster av variation (Kontrast, Separation, Generalisering, Fusion), Learning Study |
| **De Fyra Bedömningsmetaforerna** | Bell & Mislevy (2021) | Assessment as Practice, Feedback Loop (Grainsize: fine vs large), Evidentiary Argument (Toulmin-modell), Measurement (Psykometri) |
| **PLATO Observationsramverk** | Tengberg & Wejrum (2021); Grossman et al. (2013) | 4 Domäner, 12 Variabler (MOD, SUI, FDBK, ALL, IC, CD, TBI, ROC, CPK, PUR, BM, TM), Video-baserad segmentkodning |
| **Datadrivet Beslutsfattande (DBDM)** | Hoogland et al. (2016) | Cyklisk DBDM-process, 4 Förutsättningskategorier (Verktyg, Lärarens datalitteracitet/attityd, Elevmedverkan, Skolkontext/Ledarskap) |
| **Forskningslitteracitet & Kunskapstransformation** | Skolforskningsinstitutet (2022); Persson (2017); McIntyre (2005) | Forskningslitteracitet, Förklarings- vs Förståelseorienterad forskning, Kunskapstransformation (Vetenskaplig -> Personlig -> Praktisk) |
| **Synligt Lärande & Strukturerad Undervisning** | Hattie (2014); Tyberg | 7-stegsmodell för lektionsdesign, Lärandemål, Success Criteria (Analytiska/Holistiska), Check for Understanding (CFU), Lower/Higher-Order Thinking |
| **Kausala Mekanismer i Kompetensutveckling** | Kirsten & Lindvall (2024); Sims et al. (2023) | Kausal inferens (RCT/Kvasi-experiment), Mekanismen modellering (Videodemonstrationer), Datadriven coachning, Mottagarkapacitet |

---

## 2. Inlärningsteori: Variationsteorin om Lärande (*Variation Theory of Learning*)

Variationsteorin är en fenomenografiskt förankrad inlärningsteori utvecklad av Ference Marton, Angelika Kullberg m.fl. Teorin postulerar att lärande inte handlar om passiv överföring av information eller allmän metodvariation, utan om förändringar i hur en lärande erfar, uppfattar och urskiljer ett specifikt ämnesinnehåll.

### 2.1 Konstruktet Lärandeobjekt (*Object of Learning*)
Lärandeobjektet definieras som den specifika förmåga, förståelse eller kognitiva struktur (*target capability*) som eleven ska utveckla i relation till ett ämnesinnehåll. Teorin skiljer strikt mellan tre tillstånd av lärandeobjektet:

1. **Det avsedda lärandeobjektet (*Intended Object of Learning*)**: Lärarens planerade pedagogiska mål, expliciterat i lektionsplaneringen tillsammans med antagna kritiska aspekter och planerade variationsmönster.
2. **Det genomförda/iscensatta lärandeobjektet (*Enacted Object of Learning*)**: Det rum av lärandemöjligheter (*space of learning*) som faktiskt öppnas upp i klassrummet. Det dokumenteras och utvärderas via lektionsobservationer eller videoinspelningar genom att kartlägga vilka mönster av variation som reellt manifesterades på tavlan/i samtalet.
3. **Det levda lärandeobjektet (*Lived Object of Learning*)**: Vad eleverna faktiskt uppfattar, urskiljer och erövrar. Det mäts empiriskt genom specialdesignade förtester, eftertester (exit tickets) eller analys av elevlösningar.

### 2.2 Kritiska Aspekter och Kritiska Detaljer (*Critical Aspects & Features*)
* **Kritiska aspekter (*Critical Aspects*)**: De specifika dimensioner eller gränsdragningar i ämnesinnehållet som eleven ännu inte urskiljer, men som är helt nödvändiga att uppmärksamma för att bemästra lärandeobjektet. Kritiska aspekter är relationella (kopplade till både innehållets struktur och elevernas nuvarande förståelsehorisont) och kan inte teoretiskt deduceras från ämnesdisciplinen alena – de måste identifieras empiriskt genom analys av elevdata och felmönster.
* **Kritiska detaljer (*Critical Features*)**: De specifika värden eller tillstånd inom en kritisk aspekt som ställs mot varandra för att synliggöra dimensionen.

### 2.3 Mönster av Variation (*Patterns of Variation*)
För att göra en kritisk aspekt möjlig att urskilja krävs att undervisningen öppnar upp en dimension av variation kring den aspekten medan övriga faktorer hålls konstanta (invarianta). Teorin definierar fyra systematiska mönster av variation:

* **Kontrast (*Contrast*)**: Att ställa det som ska läras mot vad det *inte* är, eller att ställa två motstridiga värden mot varandra (t.ex. att kontrastera matematisk likhet `x = 5` med programmeringens tilldelning `x = x + 1` medan variabelnamnet hålls invariant).
* **Separation (*Separation*)**: Att variera en specifik kritisk aspekt isolerat medan alla andra aspekter hålls invarianta, så att eleven kan frikoppla den aspekten från helheten (t.ex. variera armlängden hos en vinkel medan vinkelöppningen hålls konstant för att visa att armlängd inte påverkar vinkelstorlek).
* **Generalisering (*Generalization*)**: Att hålla den kritiska aspekten invariant men variera sammanhanget eller den yttre representationen (t.ex. visa att bråket 1/2 kan representeras av en cirkel, en rektangel, ett antal föremål eller en punkt på en tallinje).
* **Fusion (*Fusion*)**: Att låta flera kritiska aspekter variera samtidigt så att eleven tvingas hantera och samordna dem i ett mer komplext sammanhang (t.ex. i kodblocket `a = 5; b = a; a = 10` där både sekventiell överskrivning och värdekopiering varierar parallellt).

### 2.4 Metodologi: Learning Study
En iterativ, cyklisk aktionsforskningsmodell (baserad på japansk *Lesson Study*) där lärare i lag: (1) identifierar ett lärandeobjekt och estimerar kritiska aspekter via förtester, (2) planerar en forskningslektion utifrån mönster av variation, (3) genomför och videoinspelar lektionen i en klass, (4) analyserar lektionsvideon och eftertesterna för att jämföra det *enacted* och *lived* lärandeobjektet, samt (5) reviderar lektionsdesignen inför genomförande i en ny klass.

---

## 3. Bedömningsteori och Psykometri: De Fyra Bedömningsmetaforerna

Courtney Bell och Robert Mislevy (2021) presenterar ett övergripande teoretiskt ramverk bestående av fyra begreppsramar (metaforer) för att utvärdera och designa bedömningssystem för undervisningskvalitet. Ramverket förklarar varför konfliktlinjer uppstår mellan olika intressenter (lärare, rektorer, forskare, beslutsfattare).

### 3.1 Bedömning som Praktik (*Assessment as Practice*)
* **Definierande mekanism**: Betraktar bedömning som en situerad, sociokulturell klassrumsaktivitet som överlappar med men skiljer sig från själva undervisningspraktiken.
* **Analytiskt fokus**: Hur introduktion av bedömningsverktyg (t.ex. observationsprotokoll eller licensieringstester) förändrar aktörernas beteende, utvecklar nya språkresurser eller skapar oavsiktliga anpassningseffekter (t.ex. att lärare lär sig vilka specifika lektioner som ger höga poäng i ett utvärderingssystem).

### 3.2 Bedömning som Återkopplingsslinga (*Assessment as Feedback Loop*)
* **Definierande mekanism**: Analyserar bedömningsdata utifrån informationsanvändarens roll, beslutssammanhang, tidslinje (*timescale*) och detaljeringsgrad (*grainsize*).
* **Kärnkonstrukt**:
  * **Fine-grained information (finkornig data)**: Detaljerad, specifik information om enskilda aspekter av en lärares eller elevs prestation (t.ex. enskilda indikatorer i en lektionsobservation eller specifika quizfrågor). Används av lärare i korta tidsskalor för formativ undervisningsutveckling.
  * **Large-grained information (grovkornig data)**: Aggregerade helhetsomdömen eller sammanlagda indexpoäng. Används av förvaltningar och beslutsfattare för storskaliga personalbeslut eller strategisk styrning.
* **Informationsförlust (*Data Distortion*)**: När data rör sig från lärarnivå till förvaltningsnivå går den finkorniga nyanseringen förlorad, vilket innebär att samma bedömningsinstrument kan vara mycket värdefullt för en aktör men helt obrukbart eller missvisande för en annan.

### 3.3 Bedömning som Bevisföring (*Assessment as Evidentiary Argument*)
* **Definierande mekanism**: Tillämpar filosofen Stephen Toulmins argumentationsmodell för att utvärdera validiteten i de slutsatser (*claims*) som dras utifrån bedömningsdata.
* **Strukturella komponenter**:
  * **Data ($D$)**: Det observerade utfallet (t.ex. källkodsloggar, enkätpoäng, observationsbetyg).
  * **Claim ($C$)**: Det påstående om undervisningskvalitet eller förmåga som datan avses stödja.
  * **Warrant ($W$)**: Rättfärdigandet eller den teoretiska/empiriska bron som kopplar $D$ till $C$.
  * **Backing ($B$)**: Underliggande vetenskapligt stöd för $W$.
  * **Alternative Explanations ($A$)**: Plausibla alternativa förklaringar eller hot mot validiteten (t.ex. rater-bias, ogynnsam lektionstyp, tillfällig elevsammansättning).
  * **Rebuttal ($R$)**: Bevis som vederlägger eller bekräftar de alternativa förklaringarna.
* **Separation av Argumentsslingor**: Skiljer mellan *Interpretation Arguments* (slutsatsen att en poäng mäter en viss förmåga) och *Use Arguments* (slutsatsen att poängen kan användas för ett visst beslut, t.ex. lönesättning eller licensiering).

### 3.4 Bedömning som Mätning (*Assessment as Measurement*)
* **Definierande mekanism**: Modellbaserat resonemang (*model-based reasoning*) som tillämpar statistiska och psykometriska verktyg för att kvantifiera observatörsöverensstämmelse, mätfel och varianskomponenter.
* **Tillämpade modeller**:
  * **Generaliserbarhetsteori ($G$-teori)**: Isolerar och kvantifierar hur mycket av poängvariansen som beror på läraren (latent trait) kontra "brus" såsom observatörer (*raters*), lektionstillfällen (*occasions*) eller elevgrupper.
  * **Mätfelsosäkerhet**: Påvisar att pedagogiska mätningar aldrig kan likställas med fysikaliska mått (som längd eller vikt), utan alltid vilar på förenklade modellantaganden som innehåller felvarians (*misfit*).

---

## 4. Klassrumsanalys: PLATO-ramverket (*Protocol for Language Arts Teaching Observations*)

PLATO är ett forskningsbaserat, strukturerat observationsobservationsprotokoll utvecklat av Pam Grossman et al. och tillämpat i skandinavisk kontext av Michael Tengberg & Marie Wejrum (2021). Protokollet delar in lektioner i 15-minuterssegment och bedömer undervisningen utifrån 12 variabler fördelade på 4 övergripande domäner på en 4-gradig skala (1 = saknas/obefintlig, 4 = konsekvent och stark förekomst).

### 4.1 Domäner och Variabler i PLATO

Protokollets tolv variabler är fördelade på följande fyra huvuddomäner:

1. **Instructional Scaffolding (Stödstrukturer för lärande)**:
   * **Modeling (MOD)**: Lärarens explicita demonstrering och "högtänkande" kring hur en uppgift, färdighet eller kognitiv process utförs.
   * **Strategy Use and Instruction (SUI)**: Explicit undervisning i och namngivning av kognitiva och metakognitiva strategier, samt modellering av när och varför strategierna ska tillämpas.
   * **Feedback (FDBK)**: Kvaliteten och finkornigheten på lärarens framåtriktade och uppgiftsspecifika återkoppling till eleverna under lektionens gång.
   * **Accommodations for Language Learning (ALL)**: Specifika anpassningar och språkliga stödställningar för flerspråkiga elever.

2. **Disciplinary Demand (Ämnesmässig och Kognitiv Utmaning)**:
   * **Intellectual Challenge (IC)**: I vilken utsträckning uppgifter och klassrumsinteraktion kräver högre kognitiva processer (analys, inferens, utvärdering) snarare än mekanisk procedur.
   * **Classroom Discourse (CD)**: Kvaliteten på klassrumssamtalet – om det kännetecknas av dialogisk undersökning där elever motiverar och utvecklar sina resonemang, eller monologisk lärarkontroll.
   * **Text-Based Instruction (TBI)**: Hur djupgående och centralt arbetet med källtexter är integrerat i undervisningen.

3. **Representations and Use of Content (Innehållets Representation och Användning)**:
   * **Representation of Content (ROC)**: Hur ämnesinnehållet visas, illustreras eller omvandlas genom modeller, analogier och visuella stöd.
   * **Connections to Prior Knowledge (CPK)**: Explicita kopplingar mellan dagens lektionsinnehåll och elevernas tidigare kunskaper eller erfarenheter.
   * **Purpose (PUR)**: Tydliggörande av lektionens didaktiska syfte – inte enbart genom att läsa upp läroplansmål, utan genom att förklara *varför* aktiviteten genomförs och hur den utvecklar eleven som ämnesutövare, samt återknyta till detta i lektionsavslutningen.

4. **Classroom Environment (Klassrumsklimat och Tidsanvändning)**:
   * **Behavior Management (BM)**: Lärarens förmåga att upprätthålla studiero och hantera störningsmoment.
   * **Time Management (TM)**: Effektiv tidsanvändning och minimering av ställtid/spilltid under lektionen.

---

## 5. Skolutveckling: Datadrivet Beslutsfattande (*Data-Based Decision Making, DBDM*)

Inge Hoogland et al. (2016) definierar DBDM som en systematisk, cyklisk process där befintliga data i skolan samlas in, analyseras och tolkas för att anpassa undervisningen och utvärdera genomförda åtgärder på klassrumsnivå.

### 5.1 Den Cykliska DBDM-modellen
Processen består av sex iterativa steg: (1) Fastställa ett tydligt syfte med dataanvändningen, (2) Systematisk datainsamling (via tester, loggar, observationer), (3) Dataanalys för att identifiera elevbehov, (4) Datatolkning för att formulera pedagogiska åtgärder, (5) Genomförande av riktade undervisningsanpassningar, samt (6) Utvärdering av åtgärdernas effekter, vilket initierar en ny återkopplingsslinga.

### 5.2 Förutsättningskategorier för Framgångsrik DBDM
Hoogland et al. identifierar nio evidensbaserade förutsättningar indelade i fyra huvudkategorier:

1. **Bedömningsverktyg och processer (*Assessment tools & processes*)**: Tillgång till valida, reliabla och finkorniga bedömningsinstrument som ger snabb feedback under läsåret.
2. **Lärarrelaterade förutsättningar (*Teacher prerequisites*)**:
   * **Datalitteracitet (*Data literacy*)**: Lärarens förmåga att samla in, analysera och tolka elevdata samt översätta analysen till ämnesdidaktisk handling (*pedagogical content knowledge, PCK*).
   * **Attityd (*Data use attitude*)**: Tilltro till att dataanvändning leder till faktiska elevframsteg (*teacher efficacy*) snarare än administrativ kontroll.
   * **Samarbete (*Collaboration*)**: Kollegialt utbyte kring dataanalys och gemensam lektionsplanering.
3. **Elevrelaterade förutsättningar (*Student role*)**: Involvering av elever som aktiva medaktörer i sin egen resultatdata.
4. **Skolkontext och ledarskap (*School context & leadership*)**:
   * **DBDM-Ledarskap**: Skolledare som modellerar datalitteracitet, sätter tydliga normer, fördelar beslutsmandat och följer upp arbete i klassrummen.
   * **Kultur & Resurser**: En tillitsfull skolkultur och schemalagd tid avsatt för kollegial dataanalys.
   * **Externa faktorer**: Balans mellan yttre kontrolltryck (*accountability pressure*) och pedagogisk frihet.

---

## 6. Forskningslitteracitet och Kunskapstransformation

Rapporten från Skolforskningsinstitutet (2022) samt teoretiska arbeten av Sven Persson (2017) och Donald McIntyre (2005) behandlar spänningsfältet mellan vetenskaplig kunskap och lärares beprövade erfarenhet.

### 6.1 Forskningslitteracitet (*Research Literacy*)
Forskningslitteracitet definieras som förmågan att förstå, kritiskt värdera och strategiskt använda vetenskaplig kunskap i ett specifikt pedagogiskt sammanhang. Det kräver tre delkompetenser:
1. **Kunskapstypologisk förståelse**: Förmåga att skilja mellan *förklaringsorienterad forskning* (som undersöker kausala effekter och insatser, t.ex. RCT-studier) och *förståelseorienterad forskning* (som utvecklar teoretiska begrepp, metaforer och kvalitativa modeller).
2. **Textkritisk sortering**: Förmåga att skilja mellan *originalforskning* (primär- och sekundärforskning publicerad i vetenskapliga tidskrifter med *peer-review*) och *litteratur om forskning* (populärvetenskap, myndighetstexter, fackböcker).
3. **Transformationsförmåga**: Förmåga att översätta och anpassa generell vetenskaplig kunskap till den unika lokalbanan i det egna klassrummet.

### 6.2 Kunskapstransformation (*Knowledge Translation*)
Vetenskaplig kunskap är till sin natur generell och abstrakt. Lärares professionskunskap uppdelas enligt Wieser (2016) och McIntyre (2005) i två former:
* **Personlig kunskap**: Reflekterad och medveten kunskap som används vid planering, utvärdering och motivering av didaktiska val.
* **Praktisk kunskap**: Situerad, kontextberoende och integrerad kunskap som aktiveras i stunden när läraren undervisar.

Transformation innebär att läraren (enskilt eller i kollegium) översätter den abstrakta teoretiska kunskapen till sin personliga kunskap och därefter omsätter den i praktisk klassrumshandling.

---

## 7. Explicit Undervisningsdesign: Synligt Lärande och Strukturerad Undervisning

John Hatties (2014) syntes om *Synligt lärande*, tolkat och operationaliserat i lektionsplaneringsmodeller av Emil Tyberg, uppställer ett vetenskapligt baserat ramverk för strukturerad undervisning.

### 7.1 De Sju Stegen i Strukturerad Lärardesign

Modellen ställer upp följande sju sekventiella faser för lektionsplanering och klassrumsgenomförande:

1. **Lärandemål (*Learning Intentions*)**: Tydliggörande av vad eleverna ska förstå eller bemästra. Delas upp i *huvudmål* (vad eleverna ska kunna efter lektionen) och *sekundärmål* (vad de ska träna på).
2. **Kriterier för måluppfyllelse (*Success Criteria*)**: Explicita framgångskriterier som gör måluppfyllelsen transparent. Balanserar *analytisk bedömning* (detaljer, funktioner, regler) och *holistisk bedömning* (helhetsstruktur, syfte, sammanhang).
3. **Bygga engagemang (*Hook / Engagement*)**: Inledande aktivering av elevernas uppmärksamhet och koppling till tidigare kunskap.
4. **Input, Modellering och Kontroll av förståelse (*Check for Understanding, CFU*)**: Läraren presenterar innehållet (input), modellerar förväntad slutprodukt/tankegång (MOD), och genomför omedelbara förståelsekontroller (CFU) med hela klassen innan eleverna släpps till eget arbete, för att förhindra kognitiv överbelastning och felsvar.
5. **Handledd övning (*Guided Practice*)**: Eleverna tillämpar kunskapen under lärarens aktiva tillsyn, stödställning och formativa återkoppling.
6. **Summering av lektionen (*Lesson Summary / Closure*)**: Metakognitiv samling i slutet av lektionen där läraren och eleverna återknyter till lärandemålen och klargör lektionens kärnpunkter.
7. **Öva självständigt (*Independent Practice*)**: Självständigt arbete (eller läxa) där kunskapen tillämpas i nya, okända kontexter för att uppnå konsolidering och transfer.

---

## 8. Kausala Mekanismer i Lärares Kompetensutveckling

Nils Kirsten och Jannika Lindvall (2024) sammanfattar den internationella effektforskningen (baserad på kontrollerade experimentella studier, RCT, och kvasi-experiment) gällande vilka kompetensutvecklingsmodeller som påvisat orsakssamband (*kausala effekter*) med förbättrad undervisningskvalitet och höjda elevresultat.

### 8.1 Metodologiska Kriterier för Kausal Inferens
Effektforskning kräver experimentell eller kvasi-experimentell design för att isolera kausala effekter och utesluta bakomliggande störfaktorer (*confounders*). Enbart korrelationsstudier eller deltagarnas egna nöjdhetsutvärderingar saknar bevisvärde för faktiska undervisningseffekter.

### 8.2 Evidensbaserade Nyckelmekanismer (Sims et al., 2023; Kirsten & Lindvall, 2024)
* **Modellering via Videodemonstrationer**: Användning av videobibliotek som visar autentiska lektionsmoment (t.ex. programmet *My Teaching Partner*).
* **Riktad Coachning och Videoåterkoppling**: Att lärare filmar sin egen undervisning och får återkoppling från en utbildad coach utifrån ett strukturerat, forskningsbaserat observationsprotokoll (t.ex. PLATO, CLASS eller Framework for Teaching).
* **Ämnesspecifik Strategiundervisning**: Kompetensutveckling som fokuserar snävt på specifika ämnesdidaktiska undervisningsstrategier och elevens kognitiva svårigheter framför generella pedagogiska grepp.
* **Mottagarkapacitet och Organisatorisk Förankring**: Närvaron av en lokalt placerad, ämneskompetent "mottagare" eller förändringsagent (*change agent*) inom skolförvaltningen samt avsatt schemalagd tid för kollegial planering och reflektion.
