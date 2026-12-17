# Vetenskapliga Teorier och Modeller inom Design av IT för Lärande (TIA205): En Ontologisk och Operativ Specifikation för AI-system

Detta dokument utgör en komplett, systematisk och källgrundad specifikation av samtliga vetenskapliga teorier, ramverk och modeller som ingår i kurslitteraturen för *Design av IT för lärande (TIA205)*. Specifikationen är utformad för att ge ett annat AI-system eller en mänsklig systemarkitekt en entydig, teoretiskt och operativt exakt förståelse för varje modell.

Dokumentet är strukturerat i sex övergripande teoretiska domäner. För varje modell redovisas dess kanoniska namn, upphovspersoner, teoretiska paradigmtillhörighet, kärnantaganden, strukturella komponenter, in- och utmatningar (inputs/outputs) samt diagnostiska AI-kriterier för automatiserad identifiering och tillämpning.

---

## 1. Domän 1: Designmetodik, Problemlösning och AI-samarbete

### 1.1 Abduktiv Logik och Ramverksskapande (Frame Creation)
* **Kanoniskt namn**: Core of Design Thinking: Abductive Reasoning and Frame Creation
* **Primära upphovspersoner**: Kees Dorst (2011)
* **Teoretisk domän**: Designteori, Formell logik för problemlösning och Människa-datorinteraktionsmetodik.
* **Kärnantagande och Teoretisk Mekanism**: Dorst modellerar designmetodik genom formell logik och skiljer mellan deduktion, induktion och två former av abduktion (Abduction-1 och Abduction-2). Medan konventionell problemlösning opererar inom sluta ramar där arbetsprincipen ("hur") eller objektet ("vad") är känt, kännetecknas komplexa, öppna och paradoxala designproblem av att både objektet och arbetsprincipen är okända. Problemlösningen kräver då ett parallellt skapande av ett "vad" (en produkt, tjänst eller ett IT-system) och ett "hur" (en arbetsprincip) för att uppnå ett önskat värde. Skapandet av ett nytt ramverk (*frame creation*) fungerar som den centrala kognitiva mekanismen för att lösa upp paradoxer genom att omformulera problemställningen utifrån periferiska teman i den bredare kontexten.
* **Strukturella Komponenter och Formella Ekvationer**:
  * **Deduktion**: $\text{Vad (objekt)} + \text{Hur (arbetsprincip)} \rightarrow \text{Observerat resultat}$.
  * **Induktion**: $\text{Vad (objekt)} + \text{??? (okänd arbetsprincip)} \rightarrow \text{Observerat resultat}$.
  * **Sluten Abduktion (Abduction-1)**: $\text{??? (okänt objekt)} + \text{Hur (känd arbetsprincip)} \rightarrow \text{Önskat värde}$.
  * **Öppen Abduktion (Abduction-2)**: $\text{??? (okänt objekt)} + \text{??? (okänd arbetsprincip)} \rightarrow \text{Önskat värde}$.
  * **Ramverk (Frame)**: Den generella implikationen att tillämpningen av en viss arbetsprincip på en viss problembild kommer att leda till det eftersträvade värdet ($\text{OM vi betraktar situationen från denna vinkel, SÅ skapar vi detta värde}$).
  * **Ramverksskapandets process**: Dekonstruktion av den initiala klientramen $\rightarrow$ Identifiering av kärnparadoxen $\rightarrow$ Sökning i den bredare kontexten efter dolda teman $\rightarrow$ Formulering av nytt ramverk $\rightarrow$ Parallell generering av objekt och arbetsprincip.
* **Operativ Inmatning och Utmatning**:
  * *Input*: En öppen, komplex och paradoxal problemsituation samt ett eftersträvat värde.
  * *Output*: Ett nytt konceptuellt ramverk, en verifierad arbetsprincip samt en konkret produktdesign/systemdesign.
* **Diagnostiska AI-kriterier**: AI-systemet identifierar denna modell när en uppgift kräver dekonstruktion av låsta problemformuleringar, parallell syntes av både systemmekanism och systemobjekt, samt omdefiniering av målfunktioner via kontextuella teman.

---

### 1.2 Double Diamond och Människa-AI-samarbete i Designprocessen
* **Kanoniskt namn**: Human-AI Design Collaboration mapped via the Double Diamond Model
* **Primära upphovspersoner**: Seo-young Lee, Matthew Law & Guy Hoffman (2025); baserat på UK Design Councils Double Diamond (2004).
* **Teoretisk domän**: Människa-datorinteraktion (HCI), AI-stödda designsystem (AI-DSS).
* **Kärnantagande och Teoretisk Mekanism**: Double Diamond-modellen uppdelar designprocessen i fyra faser som växelvis tillämpar divergent och konvergent tänkande över problemrummet och lösningsrummet. Lee et al. kartlägger hur artificiell intelligens stödjer mänskliga designergrupper och påvisar en strukturell obalans: drygt 70 procent av befintliga AI-designstöd fokuserar exklusivt på den senare hälften av processen (Develop och Deliver), där AI genererar och utvärderar specifika lösningar. De tidiga faserna (Discover och Define), som hanterar svårdefinierade (*wicked*) problem och problemformulering, kräver istället generativ AI och storskaliga språkmodeller som kan agera kognitiv partner för inspirerande metaforer, restriktionsdefiniering och utforskning av designmaterial.
* **Strukturella Komponenter**:
  * **Fas 1: Discover (Divergent problemrum)**: Utforskning av användarbehov, kontextuella variabler och problemgränser. AI-roll: dataaggregering, informationsåtkomst och generering av initiala uppslag.
  * **Fas 2: Define (Konvergent problemrum)**: Syntes av insikter, klusteranalys och tydlig avgränsning av designutmaningen. AI-roll: extraktion av teman, kodning av kvalitativ data och numerisk definiering av designrestriktioner.
  * **Fas 3: Develop (Divergent lösningsrum)**: Idégenerering och konceptutveckling för lösningar. AI-roll: automatisk generering av mångsidiga lösningsförslag, visuell co-creation och diffusionsmodeller.
  * **Fas 4: Deliver (Konvergent lösningsrum)**: Prototypframtagning, utvärdering och testning. AI-roll: automatiserad användarsimulering, känsloanalys av användarfeedback och kodgenerering för prototypförfining.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Användardata, domänrestriktioner och designutmaningar i olika mognadsgrader.
  * *Output*: Problemlinjer, domänrestriktioner, prototypvarianter samt simulerad utvärderingsdata.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar denna modell när det måste välja lämplig interaktionsform (inspiratör, restriktionssättare, generatör eller utvärderare) beroende på om designern befinner sig i problemrummet (Discover/Define) eller lösningsrummet (Develop/Deliver).

---

### 1.3 Människocentrerade AI-designprinciper för Generativ AI
* **Kanoniskt namn**: Human-Centered AI (HCAI) Design Principles for Generative AI
* **Primära upphovspersoner**: Justin D. Weisz, Jiaming He & Michael Muller (2025).
* **Teoretisk domän**: Människocentrerad Artificiell Intelligens (HCAI), Generativ AI-interaktionsdesign.
* **Kärnantagande och Teoretisk Mekanism**: Generativ AI introducerar storskalig, icke-deterministisk innehållsgenerering som skapar nya utmaningar kring användaragens, upphovsrätt, vilseledande och kontroll. HCAI-principerna för generativ AI ställer krav på att systemet explicit bevarar mänsklig agens och identitet i den kreativa processen. AI-systemet skall inte ersätta mänskligt beslutstagande utan erbjuda transparens, förklarbarhet (self-explanation) och granulär användarkontroll, samtidigt som det förhindrar manipulation och upprätthåller tydliga gränser för upphovsrätt och källattributering.
* **Strukturella Komponenter**:
  * **Agens och Kontroll**: Människan sätter strategiska mål och fattar slutgiltiga beslut; AI:n fungerar som ett adaptivt verktyg eller medskapare.
  * **Transparens och Förklarbarhet**: Systemet redovisar sina osäkerheter, underliggande datakällor och logiken bakom genererade förslag.
  * **Identitetsskydd och Integritet**: Förhindrar fabrikation av personliga attribut, författarskap eller osanna påståenden.
  * **Säkerhet mot Vilseledning**: Mekanismer för att identifiera syntetiskt material och förhindra skadlig användning.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Användarprompter, källdokumentation och kontrollparametrar.
  * *Output*: Förklarbara, källbaserade och kontrollerade generativa förslag utan fabrikationer.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar dessa principer när det genererar text, bild eller kod, genom att upprätthålla strikt källtrohet, undvika osann författarskapsattributering och erbjuda transparens kring sin egen osäkerhet.

---

## 2. Domän 2: Användarcentrerad Design och Tillgänglighet

### 2.1 ISO 13407 Människocentrerad Designprocess för Interaktiva System
* **Kanoniskt namn**: Human-Centred Design (HCD) Process for Interactive Systems (ISO 13407)
* **Primära upphovspersoner**: Martin Maguire (2001); baserat på ISO 13407-standarden.
* **Teoretisk domän**: Människa-datorinteraktion (HCI), Användbarhetsteknik (Usability Engineering).
* **Kärnantagande och Teoretisk Mekanism**: Hög användbarhet och systemframgång uppnås endast genom att aktivt integrera användarperspektivet, användarens kontext och uppgiftskrav i en iterativ utvecklingscykel. Maguire strukturerar HCD-processen i fem sammankopplade delprocesser. Modellen betonar en lämplig funktionsfördelning (*allocation of function*) mellan människa och teknik baserat på mänskliga kognitiva förmågor och begränsningar, samt kontinuerlig utvärdering mot mätbara användbarhetsmål.
* **Strukturella Komponenter**:
  1. **Planera HCD-processen**: Identifiera intressenter, avsätt resurser och koppla användbarhet till projektets övergripande mål.
  2. **Förstå och specificera användningskontexten (*Context of Use*)**: Kartlägga användare (egenskaper, kunskap), uppgifter (mål, frekvens, kognitiv belastning) och miljö (fysisk, teknisk, organisatorisk).
  3. **Specificera användar- och organisationskrav**: Formulera mätbara användbarhetskriterier, funktionella krav och arbetsflödesscenarier.
  4. **Producera designlösningar och prototyper**: Iterativ framtagning av allt från pappersskisser till interaktiva mjukvaruprototyper.
  5. **Utföra användarbaserad utvärdering**: Formativ testning av prototyper med representativa användare som utför reella uppgifter för att identifiera användbarhetsproblem.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Användarprofiler, kontextuella miljödata och domänspecifika arbetsflöden.
  * *Output*: Kravspecifikationer, användbarhetsbenchmarks, iterativa prototyper och utvärderingsrapporter.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar ISO 13407 när det strukturerar utvecklingsprojekt i sekventiella och iterativa steg med explicita krav på kontextanalys, prototypvalidering och användarcentrerade mätpunkter.

---

### 2.2 Universell Utformning för Lärande (UDL) och Undervisning (UDI)
* **Kanoniskt namn**: Universal Design for Learning (UDL) and Universal Design for Instruction (UDI)
* **Primära upphovspersoner**: Joan M. McGuire, Sally S. Scott & Stan F. Shaw (2006); CAST (2006); Scott, McGuire & Shaw (2001).
* **Teoretisk domän**: Inkluderande pedagogik, Universell utformning (Universal Design).
* **Kärnantagande och Teoretisk Mekanism**: Istället för att i efterhand göra specialanpassningar eller reaktiva stödåtgärder för enskilda studenter med funktionsnedsättningar eller varierande bakgrund, ska utbildningsmiljöer, läroplaner och IT-stöd från början designas proaktivt för att vara tillgängliga för bredast möjliga användargrupp utan att akademiska standarder sänks. UDL fokuserar på kognitiva nätverk och läroplansflexibilitet, medan UDI överför arkitekturens nio principer för universell utformning till högre utbildningsmiljöer.
* **Strukturella Komponenter**:
  * **UDL:s tre kärnkvaliteter (CAST)**:
    1. *Multipla medel för representation*: Erbjuda information i olika format (text, ljud, grafik) för att stödja det perceptuella och konceptuella nätverket.
    2. *Multipla medel för uttryck och handling*: Erbjuda varierade sätt för studenter att demonstrera sina kunskaper och färdigheter.
    3. *Multipla medel för engagemang*: Erbjuda olika vägar för att stimulera intresse, motivation och självreglerat lärande.
  * **UDI:s nio principer (Scott et al., 2001)**:
    1. *Rättvis användning (Equitable use)*: Identiska eller ekvivalenta medel för alla användare.
    2. *Flexibilitet i användning (Flexibility in use)*: Anpassning till individuell takt och preferenser.
    3. *Enkel och intuitiv (Simple and intuitive)*: Eliminering av onödig komplexitet.
    4. *Uppfattbar information (Perceptible information)*: Effektiv kommunikation oavsett sensoriska förutsättningar.
    5. *Tolerans för misstag (Tolerance for error)*: Minimera konsekvenser av oavsiktliga fel; anpassning till förkunskaper.
    6. *Låg fysisk ansträngning (Low physical effort)*: Minimera icke-essentiell fysisk belastning.
    7. *Storlek och utrymme för åtkomst (Size and space for approach and use)*: Lämpligt utrymme oavsett kroppsstorlek eller rörlighet.
    8. *Ett community av lärande (A community of learners)*: Främja interaktion och kommunikation mellan studenter och lärare.
    9. *Instruktionsklimat (Instructional climate)*: Välkomnande, inkluderande miljö med höga förväntningar.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Mångsidiga studentprofiler, tillgänglighetskrav och kursmål.
  * *Output*: Multi-modalt lärmaterial, flexibla examinationsformer och tillgängliga digitala gränssnitt.
* **Diagnostiska AI-kriterier**: AI-systemet identifierar denna modell när det genererar eller analyserar lärmiljöer som proaktivt erbjuder alternativa representationsformer, flexibla svarsmetoder och barriärfria interaktionsmönster.

---

## 3. Domän 3: Instruktionsdesign och Komplexa Lärandemodeller

### 3.1 4C/ID-modellen (Four-Component Instructional Design)
* **Kanoniskt namn**: Four-Component Instructional Design (4C/ID) Model for Complex Learning
* **Primära upphovspersoner**: Jeroen J. G. van Merriënboer & Paul A. Kirschner (2018); Jeroen J. G. van Merriënboer (1997).
* **Teoretisk domän**: Komplex instruktionsdesign, Kognitiv belastningsteori (Cognitive Load Theory), Integrativt lärande (Syntes av konstruktivism och objektivism).
* **Kärnantagande och Teoretisk Mekanism**: Traditionell uppdelad färdighetsträning (*part-task approach*) misslyckas med att skapa överföring (*transfer of learning*) av komplexa yrkeskompetenser till nya situationer. 4C/ID-modellen ersätter detta med en helhetsansats (*whole-task approach*), där helgjutna, meningsfulla och verklighetsbaserade lärandeuppgifter utgör drivkraften i utbildningen. Lärande sker genom induktiv schemakonstruktion utifrån varierade uppgifter, kombinerat med deduktiv regelformulering och automatisering av rutinmoment. Modellen integrerar kunskaper, färdigheter och attityder i fyra sammanhängande komponenter.
* **Strukturella Komponenter**:
  1. **Lärandeuppgifter (Learning Tasks)**: Helhetsuppgifter baserade på verkliga yrkesproblem. De organiseras i komplexitetsklasser (från enkla till komplexa). Inom varje komplexitetsklass hålls komplexiteten konstant medan stödet (*scaffolding*) gradvis minskas (*fading*). Hög variabilitet över uppgifterna är ett absolut krav för schemakonstruktion och transfer.
  2. **Stödjande information (Supportive Information)**: Information som hjälper studenten att utföra icke-rutinmässiga aspekter av uppgifterna (problemlösning, resonemang, beslutsfattande). Består av mentala modeller (hur domänen är uppbyggd) och kognitiva strategier (systematiska angreppssätt). Presenteras före eller under arbete med uppgiften och är tillgänglig kontinuerligt.
  3. **Procedurinformation (Procedural Information)**: "Just-in-time"-instruktioner för rutinmässiga aspekter av uppgiften. Består av kognitiva regler och förkunskaper som behövs exakt när rutinmomentet utförs. Presenteras precis vid behov och tonas bort i takt med att rutinerna automatiseras.
  4. **Deluppgiftsträning (Part-Task Practice)**: Repetitiv träning för specifika rutinmoment som kräver en mycket hög grad av automatisering (t.ex. kalkylering, terminologi). Introduceras först efter att studenten mött rutinmomentet i en meningsfull helhetsuppgift.
  * **10-stegsutvecklingen**: (1) Designa lärandeuppgifter, (2) Utveckla bedömningsinstrument, (3) Sekvensera lärandeuppgifter, (4) Designa stödjande information, (5) Analysera kognitiva strategier, (6) Analysera mentala modeller, (7) Designa procedurinformation, (8) Analysera kognitiva regler, (9) Analysera kognitiva förkunskaper, (10) Designa deluppgiftsträning.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Yrkeskompetensprofiler, komplexa domänproblem och prestandastandarder.
  * *Output*: En fyrkomponents matris/blåkopia för en komplett utbildning strukturerad i komplexitetsklasser med inbyggt stöd och variabilitet.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar 4C/ID när det skapar läroplansstrukturer som undviker isolerad faktainlärning och istället bygger på hela, verklighetsnära fall med differentiering mellan stödjande information (icke-rutin) och procedurinformation (rutin).

---

### 3.2 ADDIE-modellen och dess Evolution inom Utbildningssystem
* **Kanoniskt namn**: ADDIE Training System / Instructional Systems Development (ISD)
* **Primära upphovspersoner**: W. Clayton Allen (2006); ursprungligen utvecklad av U.S. Air Force (AFMAN 36-2234).
* **Teoretisk domän**: Systemteknik tillämpad på utbildning (Instructional Systems Design - ISD), Kvalitetsförbättring (Quality Improvement - QI).
* **Kärnantagande och Teoretisk Mekanism**: ADDIE är en systematisk problemlösningsmodell för att analysera, designa, utveckla, implementera och utvärdera utbildningsprogram. Modellen har utvecklats från en stel, första-generations beteendemässig modell (baserad på mål, förtest, instruktion och eftertest) till en fjärde-generations flexibel, kontinuerlig kvalitetssäkringsprocess. I moderna organisationer är ADDIE-faserna inbäddade i övergripande systemfunktioner (management, support, administration, delivery, evaluation), där utvärdering fungerar som ett centralt feedback-nätverk som möjliggör kontinuerlig återkoppling och modulär återgång till tidigare faser.
* **Strukturella Komponenter**:
  1. **Analysfas (Analysis)**: Genomföra utbildningsbehovsanalys (*Training Needs Assessment - TNA*), analysera yrkeskrav och uppgiftslistor, samt jämföra dessa med inkommande studenters förkunskaper för att identifiera den faktiska kompetensluckan (*gap analysis*).
  2. **Designfas (Design)**: Formulera mätbara delmål, konstruera bedömningsinstrument/tester, välja medier och sekvensera undervisningsmomenten.
  3. **Utvecklingsfas (Development)**: Skapa lektionsmaterial, mediakomponenter, mjukvarustöd och instruktörshandledningar. Validera enheter och korrigera brister.
  4. **Implementeringsfas (Implementation)**: Leverera utbildningsprogrammet i den faktiska lärmiljön (via instruktör, LMS eller e-lärande) och aktivera administrationssystem.
  5. **Utvärderingsfas (Evaluation)**: Löper genom alla faser. Innefattar formativ utvärdering (under utvecklingen), summativ utvärdering (vid kursslut) och operational utvärdering (långsiktig yrkesprestanda).
* **Operativ Inmatning och Utmatning**:
  * *Input*: Organisatoriska prestandaproblem, yrkesanalyser och resursspecifikationer.
  * *Output*: Kvalitetssäkrade utbildningssystem, validerat lärmaterial och utvärderingsrapporter för kontinuerlig systemförbättring.
* **Diagnostiska AI-kriterier**: AI-systemet identifierar ADDIE när ett projekt kräver en komplett livscykelhantering av utbildning, från initial behovsanalys till kontinuerlig kvalitetssäkring integrerad i organisatoriska funktioner.

---

### 3.3 Merrills Första Principer för Undervisning
* **Kanoniskt namn**: First Principles of Instruction
* **Primära upphovspersoner**: M. David Merrill (2002); utökad för e-lärande och MOOC av Anoush Margaryan, Manuela Bianco & Allison Littlejohn (2015).
* **Teoretisk domän**: Preskriptiv instruktionsteori, Syntetisk pedagogisk metateori.
* **Kärnantagande och Teoretisk Mekanism**: Merrill identifierar fem grundläggande, preskriptiva principer som är gemensamma för alla effektiva instruktionsdesignmodeller, oavsett teoretisk eller filosofisk inriktning. Lärande främjas maximalt när undervisningen är problemlösarcentrerad och engagerar studenten i en fyrfasig cykel: aktivering, demonstration, tillämpning och integration. Margaryan et al. kompletterar dessa fem aktivitetsprinciper med fem resursspecifika principer för digitala miljöer.
* **Strukturella Komponenter**:
  * **Merrills fem kärnprinciper**:
    1. *Problemcentrerad (Problem-centered)*: Lärande främjas när studenter engageras i att lösa meningsfulla, verklighetsbaserade helhetsproblem (inte bara isolerade fakta).
    2. *Aktivering (Activation)*: Lärande främjas när relevanta tidigare kunskaper eller erfarenheter aktiveras som grund för ny kunskap. Om förkunskaper saknas måste en kognitiv struktur tillhandahållas.
    3. *Demonstration (Demonstration)*: Lärande främjas när ny kunskap demonstreras i kontext (visa mig), anpassat till kunskapstypen (koncept, procedur, princip), med explicita exempel och icke-exempel.
    4. *Tillämpning (Application)*: Lärande främjas när studenten själv tillämpar den nya kunskapen (låt mig göra) genom varierad problemlösning med korrigerande feedback och gradvis minskat stöd.
    5. *Integration (Integration)*: Lärande främjas när ny kunskap integreras i studentens vardag genom reflektion, offentlig demonstration, försvar eller personlig anpassning.
  * **Margaryans utökade principer för digital lärmiljö kvalitet (Margaryan et al., 2015)**:
    6. *Kollektiv kunskap*: Lärande främjas när studenter bidrar till gemensam kunskapsbyggnad.
    7. *Kollaboration*: Lärande främjas när studenter samarbetar.
    8. *Differentiering*: Lärande främjas när olika vägar erbjuds utifrån behov.
    9. *Autentiska resurser*: Lärande främjas när resurser hämtas från verkliga kontexter.
    10. *Expert-feedback*: Lärande främjas när studenter får kvalitativ feedback från domänexperter.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Ämnesinnehåll, problemscenarier och lärandemål.
  * *Output*: En femstegs undervisningssekvens (Problem $\rightarrow$ Aktivering $\rightarrow$ Demonstration $\rightarrow$ Tillämpning $\rightarrow$ Integration) med hög pedagogisk kvalitet.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar Merrills principer vid utvärdering eller skapande av lektionsplaner genom att kontrollera om alla fyra faserna runt ett centralt problem är aktiverade, istället för att enbart erbjuda passiv information (demonstration).

---

## 4. Domän 4: Pedagogiska Ramverk och Kognitiv Teori

### 4.1 Constructive Alignment och SOLO-taxonomin
* **Kanoniskt namn**: Constructive Alignment and the Structure of the Observed Learning Outcome (SOLO) Taxonomy
* **Primära upphovspersoner**: John Biggs (1996); Biggs & Collis (1982).
* **Teoretisk domän**: Konstruktivistisk pedagogik, Kriterierelaterad bedömning, Högre utbildningsdesign.
* **Kärnantagande och Teoretisk Mekanism**: Constructive Alignment (konstruktiv länkning) förenar konstruktivistisk lärandeteori med instruktionsdesign. Utgångspunkten är att kunskap inte överförs passivt utan konstrueras aktivt av studenten genom relevanta läraktiviteter. För att skapa ett effektivt utbildningssystem krävs en systematisk länkning (*alignment*) mellan tre komponenter: avsedda lärandemål (*Intended Learning Outcomes - ILOs*), undervisnings- och läraktiviteter (*Teaching/Learning Activities - TLAs*) och examinationsuppgifter (*Assessment Tasks - ATs*). Lärandemålen definieras med explicita prestandaverb på hög kognitiv nivå. SOLO-taxonomin används för att hierarkiskt klassificera kognitiva prestandanivåer.
* **Strukturella Komponenter**:
  * **Systemets tre inriktade komponenter**:
    1. *Lärandemål (ILOs)*: Formuleras som "prestationer av förståelse" (*performances of understanding*) med hjälp av kognitiva verb.
    2. *Läraktiviteter (TLAs)*: Designas för att aktivera och framkalla exakt de verb/prestationer som angivits i målen.
    3. *Examinationsuppgifter (ATs)*: Konstrueras för att autentiskt bedöma om studenten uppnår verben på avsedd kognitiv nivå.
  * **SOLO-taxonomins fem nivåer (Biggs & Collis, 1982)**:
    1. *Förstrukturell (Prestructural)*: Uppgiften missuppfattas helt; avsaknad av relevant förståelse.
    2. *Unistrukturell (Unistructural)*: Studenten fokuserar endast på ett enskilt, isolerat aspekt eller faktum.
    3. *Multistrukturell (Multistructural)*: Studenten hanterar flera oberoende aspekter/fakta, men saknar integration och samband (kvantitativ ökning).
    4. *Relationell (Relational)*: Studenten integrerar delarna till en sammanhängande struktur och förståelse av helheten (kvalitativ förändring; t.ex. jämföra, analyser, tillämpa).
    5. *Utökad abstrakt (Extended Abstract)*: Studenten generaliserar den integrerade strukturen till nya domäner, reflekterar metakognitivt och skapar nya teorier/koncept.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Kursämnen, domänkoncept och akademiska nivåanspråk.
  * *Output*: En konstruktivt länkad kursplan där mål, aktiviteter och examination har matchande kognitiva verb och betygskriterier kopplade till SOLO.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar Constructive Alignment när det verifierar eller genererar kursplaner genom att säkerställa att verbet i lärandemålet (t.ex. *analysera*) direkt motsvaras av läraktivitetens form och examinationsuppgiftens utvärderingskriterier.

---

### 4.2 Learning by Design och de Åtta Kunskapsprocesserna
* **Kanoniskt namn**: Learning by Design: Pedagogy in the New Media Age
* **Primära upphovspersoner**: Mary Kalantzis & Bill Cope (2010); Multiliteracies Project.
* **Teoretisk domän**: Multiliterapedagogik, Lärandets epistemologi, Läraren som designer.
* **Kärnantagande och Teoretisk Mekanism**: I ett nytt digitalt mediesamhälle är traditionella, lärarcentrerade och monomodala undervisningsformer föråldrade. *Learning by Design* repositionerar läraren som designer av flexibla lärmiljöer och studenten som aktiv meningsskapare (*meaning-maker*) och agent. Lärande sker genom medveten förflyttning och vävning (*shunting/weaving*) mellan åtta specifika epistemologiska kunskapsprocesser ("sätt att veta"), vilket engagerar studenternas identitet, mångfald och livsvärldar.
* **Strukturella Komponenter**:
  * **De fyra övergripande kunskapsområdena och åtta kunskapsprocesserna**:
    1. **Erfara (Experiencing)**:
       * *Det kända (the known)*: Studenten reflekterar över sina egna tidigare erfarenheter, intressen och kulturella bakgrund.
       * *Det nya (the new)*: Studenten observerar eller sänks ned i nya, främmande situationer och texter inom sin utvecklingszon.
    2. **Begreppsliggöra (Conceptualizing)**:
       * *Genom namngivning (by naming)*: Studenten kategoriserar, differentierar och definierar begrepp och metallingvistiska termer.
       * *Med teori (with theory)*: Studenten sammanfogar begrepp till teoretiska ramverk, generaliseringar och kognitiva modeller.
    3. **Analysera (Analyzing)**:
       * *Funktionellt (functionally)*: Studenten analyserar orsak-verkan, logiska samband, strukturer och funktioner.
       * *Kritiskt (critically)*: Studenten granskar syften, intressen, maktrelationer och motiv bakom kunskap, samt reflekterar metakognitivt.
    4. **Tillämpa (Applying)**:
       * *Lämpligt (appropriately)*: Studenten tillämpar kunskap på förutsägbara, korrekta sätt i verkliga kontexter.
       * *Kreativt (creatively)*: Studenten överför kunskap till helt nya sammanhang, skapar innovativa lösningar och uttrycker sin egen röst.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Mångsidiga elevidentiteter, digitala medier och ämnesinnehåll.
  * *Output*: Dynamiska lärmoduler (*Learning Elements*) med explicita pedagogiska förflyttningar över de åtta kunskapsprocesserna.
* **Diagnostiska AI-kriterier**: AI-systemet identifierar denna modell när en lektionsplaneringsstruktur expliciterar pedagogiska val i form av "sätt att veta" (Erfara, Begreppsliggöra, Analysera, Tillämpa) och stödjer varierade navigationsvägar för differentierat lärande.

---

### 4.3 Ramverk för Autentiska Lärmiljöer (Situerat Lärande)
* **Kanoniskt namn**: Instructional Design Framework for Authentic Learning Environments
* **Primära upphovspersoner**: Jan Herrington & Ron Oliver (2000); baserat på Situerat lärande (Brown, Collins & Duguid, 1989; Lave & Wenger, 1991).
* **Teoretisk domän**: Situerad kognition (Situated Cognition), Konstruktivistiska lärmiljöer, Multimedia-design.
* **Kärnantagande och Teoretisk Mekanism**: Klyftan mellan formellt skollärande och reell yrkesutövning uppstår när kunskap undervisas dekontextualiserat som abstrakta fakta, vilket resulterar i "trög kunskap" (*inert knowledge*). Utifrån teorin om situerat lärande definierar Herrington och Oliver nio kritiska egenskaper för komplexa, multimediabaserade lärmiljöer. Lärande främjas när studenter i samarbetande par eller grupper engageras i komplexa, illadefinierade uppgifter som speglar hur kunskap faktiskt används i verkligheten.
* **Strukturella Komponenter (Nio kritiska egenskaper)**:
  1. **Erbjuda autentiska kontexter**: En fysisk/digital miljö som speglar hur kunskapen används i verkligheten, bevarar verklighetens komplexitet och erbjuder rika situational affordances utan förenkling.
  2. **Erbjuda autentiska aktiviteter**: Illadefinierade, komplexa uppgifter som kräver långvarigt undersökande under flera timmar/veckor, där studenterna själva definierar deluppgifter.
  3. **Ge tillgång till expertprestationer och modellering**: Möjlighet att observera hur experter tänker och agerar (via video, kommentarer, yrkesberättelser) samt tillgång till kamrater på olika kompetensnivåer.
  4. **Erbjuda multipla roller och perspektiv**: Mångsidiga synvinklar på problemet, vilket kräver att studenten undersöker resurser från olika teoretiska och praktiska roller.
  5. **Stödja kollaborativt kunskapsbyggande**: Uppgifter riktas till grupper snarare än individer, med gemensamma incitament.
  6. **Främja reflektion för att forma abstraktioner**: Möjlighet att återvända till upplevelser, jämföra egna lösningar med experter och kamrater samt forma abstrakta koncept.
  7. **Främja artikulering för att synliggöra tyst kunskap**: Komplexa uppgifter som kräver att studenter offentligt presenterar, försvarar och verbaliserar sina argument och tysta kunskaper.
  8. **Erbjuda coaching och scaffolding vid kritiska tillfällen**: Läraren fungerar som coach och stödstrukturer byggs in socialt och medialt utan stela, automatiska facit.
  9. **Erbjuda autentisk integrerad bedömning**: Bedömningen är sömlöst integrerad i själva aktiviteten (inte separata tester) och utvärderar faktiska produkter och prestationer.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Verklighetsnära yrkesdilemman, autentiska dokument/resurser och öppna problemställningar.
  * *Output*: Interaktiva, multimediabaserade lärmiljöer där studenter producerar autentiska artefakter under expert-coaching.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar detta ramverk när det designar problembaserade simuleringar som saknar förenklade genvägar och istället erbjuder komplexa miljöer med expertexempel, kollaborativ artikulering och inbyggd bedömning.

---

## 5. Domän 5: Utvärderingsmodeller

### 5.1 Kirkpatricks Fyranivåmodell för Utbildningsutvärdering
* **Kanoniskt namn**: Kirkpatrick Four-Level Training Evaluation Framework (med ROI-utökning)
* **Primära upphovspersoner**: Naicheng Chang & Limei Chen (2014); Donald Kirkpatrick (1975, 1998, 2006); Jack Phillips (2000).
* **Teoretisk domän**: Utbildningsutvärdering, Human Resource Development (HRD), E-lärandeevaluering.
* **Kärnantagande och Teoretisk Mekanism**: Utvärdering av ett utbildningsprogram eller digitalt lärmaterial kan inte begränsas till studenternas omedelbara nöjdhet. Kirkpatrick-modellen tillhandahåller en hierarkisk struktur i fyra nivåer (reaktion, lärande, beteende och resultat) för att mäta utbildningens effekter och värde. Chang & Chen visar hur modellen framgångsrikt tillämpas i e-lärandemiljöer för att påvisa nytta för institutioner via *Return on Expectation (ROE)* och *Return on Investment (ROI)*.
* **Strukturella Komponenter**:
  * **Nivå 1: Reaktion (Reaction)**: Mäter hur studenterna upplever och reagerar på kursen (engagemang, motivation, användarvänlighet). Verktyg: enkäter, utvärderingsformulär vid kursslut.
  * **Nivå 2: Lärande (Learning)**: Mäter ökningen i kunskap, färdigheter och förändrade attityder från före till efter utbildningen. Verktyg: gruppuppgifter, praktiska tester, prestationsregister (LMS-loggar) och skriftliga rapporter.
  * **Nivå 3: Beteende / Överföring (Behavior / Transfer)**: Mäter i vilken grad studenterna faktiskt tillämpar och överför de nya kunskaperna och färdigheterna till sina studier, sitt arbete eller sitt dagliga liv (mäts vanligtvis 3–24 månader efter kursen). Verktyg: uppföljningsenkäter, semi-strukturerade intervjuer och observationer.
  * **Nivå 4: Resultat (Results) & ROI**: Mäter de övergripande organisatoriska eller institutionella effekterna (ökad kvalitet, produktivitet, minskade kostnader, ROI och ROE). Verktyg: kostnads-nyttaanalyser, långsiktiga akademiska prestationsmått och institutionella rapporter.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Utbildningsmål, enkätdata, LMS-prestandaloggar, intervjutranskriptioner och kostnadsdata.
  * *Output*: Kvantitativ och kvalitativ utvärderingsrapport uppdelad på de fyra nivåerna med ROI/ROE-beräkning.
* **Diagnostiska AI-kriterier**: AI-systemet identifierar denna modell när det utvärderar kursers effektivitet och måste strukturera sin mätdata sekventiellt från nöjdhet (Nivå 1) och kunskapstest (Nivå 2) till reell beteendeförändring (Nivå 3) och ekonomisk/organisatorisk nytta (Nivå 4).

---

### 5.2 Modell för Formativ Utvärdering i Instruktionsdesign
* **Kanoniskt namn**: Model for Understanding Formative Evaluation in Instructional Design
* **Primära upphovspersoner**: Cynthia Weston, Lynn McAlpine & Tino Bordonaro (1995).
* **Teoretisk domän**: Formativ utvärdering, Instruktionsdesign, Beslutsfattandemodeller.
* **Kärnantagande och Teoretisk Mekanism**: Formativ utvärdering är den iterativa process där utkast till instruktionsmaterial testas, analyseras och revideras för att förbättra utbildningens kvalitet. Weston et al. upprättar ett gemensamt begreppsspråk genom att dela upp utvärderingen i två övergripande faser (Datainsamling och Revision) över fyra kärnkomponenter. Modellen lyfter fram de tysta antaganden som ofta görs kring deltagarnas kunskapsnivå och de höga kognitiva kraven när deltagare tvingas hantera flera samtidiga roller.
* **Strukturella Komponenter**:
  * **Två övergripande faser**:
    1. *Datainsamlingsfasen (Data Collection Stage)*: Utkast prövas och feedback samlas in.
    2. *Revisionsfasen (Revision Stage)*: Instruktionen modifieras baserat på insamlad feedback (litteraturen saknar ofta explicita verktyg för denna fas).
  * **Fyra kärnkomponenter**:
    1. **Deltagare (Participants)**: Klassificeras utifrån kunskapsnivå och domän som *Noviser* (avsaknad av erfarenhet/utbildning i domänen) eller *Experter* (utvecklad kunskap i ämnesdomänen eller instruktionsdesign).
    2. **Roller (Roles)**: De specifika uppgifter deltagarna tilldelas:
       * *Evaluator*: Utvecklar och leder utvärderingsstrategin.
       * *Learner*: Skapar mening och förstår instruktionen.
       * *Critic*: Granskar och fäller omdömen om instruktionen.
       * *Reviser*: Beslutar om ändringar och modifierar instruktionen.
    3. **Metoder (Methods)**:
       * *Procedurer (Procedures)*: Steg för att strukturera utvärderingen eller organisera revisionsdata.
       * *Tekniker (Techniques)*: Semistrukturerade verktyg (t.ex. intervjuer, enkäter).
       * *Instrument (Instruments)*: Högt strukturerade algoritmiska verktyg (t.ex. posttester, checklistor).
    4. **Situationer (Situations)**: Den kontext utvärderingen sker i: *Individuell* (ensam expert/novis), *En-till-en*, *Dyad*, *Liten grupp*, och *Stor grupp*.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Materialutkast, mål, projektbegränsningar, experter och noviser.
  * *Output*: En matris över valda deltagare, roller, metoder och situationer för både datainsamling och revision, resulterande i en optimerad instruktionsdesign.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar denna modell när det strukturerar utvärdering av prototypmaterial genom att explicit definiera deltagarnas expertisnivå och skilja på händelser där deltagaren agerar *Learner*, *Critic* eller *Reviser*.

---

## 6. Domän 6: Användarcentrerad Lärmiljödesign och Kognitionsmekanismer

### 6.1 Lärgapsklassificering och Kognitiv Minnesdesign
* **Kanoniskt namn**: User-Centered Learning Design, Learning Gap Analysis, and Memory/Motivation Mechanics
* **Primära upphovspersoner**: Julie Dirksen (2016).
* **Teoretisk domän**: Användarcentrerad lärandedesign (User-Centered Learning Design), Kognitiv psykologi, Beteendedesign.
* **Kärnantagande och Teoretisk Mekanism**: Effektiv lärandedesign handlar om att överbrygga avståndet mellan studentens nuvarande tillstånd och de reella kapaciteter som krävs i verkligheten. Dirksen påvisar att problem sällan beror på enbart brist på information. För att välja rätt designstrategi måste designern först diagnostisera den exakta typen av lärgap (*learning gap*). Därefter anpassas instruktionen till hur mänskligt minne (kodning/retrieval), uppmärksamhet och motivation (Elefanten och Föraren) fungerar kognitivt.
* **Strukturella Komponenter**:
  * **Lärgapsklassificering (De fem lärgapen)**:
    1. *Kunskapsgap (Knowledge Gap)*: Studenten saknar information eller konceptuell förståelse. Lösning: Tydliga förklaringar, analogier och struktur.
    2. *Färdighetsgap (Skill Gap)*: Studenten har kunskapen men saknar träning i att utföra handlingen. Lösning: Repetitiv practice, feedback och gradvis svårare utmaningar.
    3. *Motivationsgap (Motivation Gap)*: Studenten vet vad som ska göras men saknar vilja/engagemang ("Jag vet, men..."). Lösning: Tydlig återkoppling, kortsiktiga belöningar, socialt bevis och eliminering av hinder.
    4. *Vanagap (Habit Gap)*: Handlingen kräver automatiserat beteende över tid. Lösning: Triggers/prompts i miljön, implementation intentions ("Om X sker, gör Y") och nedkrympning av vanan (*shrink the habit*).
    5. *Miljögap (Environment Gap)*: Miljön eller verktygen hindrar utförandet. Lösning: Bygga in kunskap i världen (*knowledge in the world*), tillhandahålla jobbaids och rensa hinder i arbetsflödet.
  * **Kognitiva Minnes- och Uppmärksamhetsmekanismer**:
    * *Arbetsminne och Kognitiv belastning*: Begränsat utrymme; kräver chunking och begränsning av ny information.
    * *Långtidsminne (Kodning och Återkallande)*: Förstärkning av neurala banor kräver repetition och praktisk tillämpning utan monoton habituering.
    * *Elefanten och Föraren (Haidt/Dirksen)*: Föraren representerar det rationella tänkandet (lätt uttröttat); Elefanten representerar det emotionella/viscerala drivet. Lärandedesign måste tala till Elefanten för att skapa engagemang.
* **Operativ Inmatning och Utmatning**:
  * *Input*: Användarprofiler, målprestationer och identifierade hinder i beteendet.
  * *Output*: En målinriktad lärmiljödesign som kombinerar kunskapsförmedling, praktisk färdighetsträning, miljöstöd och motivationshöjande element.
* **Diagnostiska AI-kriterier**: AI-systemet tillämpar Dirksens modell när det analyserar ett inlärningsproblem genom att först kategorisera om problemet är ett Kunskaps-, Färdighets-, Motivations-, Vana- eller Miljögap, och därefter skräddarsyr åtgärden till exakt den identifierade gap-typen.

---

## Summary Matrix: Översikt över kursens modeller för AI-kategorisering

| Modell / Teori | Upphovspersoner | Huvuddomän | Nyckelmekanism / Strukturell kärna |
| :--- | :--- | :--- | :--- |
| **Abduktiv Frame Creation** | Dorst (2011) | Designteori / Logik | Parallellt skapande av "vad" och "hur" via ramverksdekonstruktion och kontextuella teman |
| **Double Diamond & AI** | Lee et al. (2025) | HCI / AI-stöd | 4 faser (Discover, Define, Develop, Deliver); AI-stödskompensation i tidiga problemrum |
| **Generativ HCAI** | Weisz et al. (2025) | HCAI / GenAI | Agensskydd, förklarbarhet, upphovsrättsgränser och förhindrande av fabrikationer |
| **ISO 13407 HCD** | Maguire (2001) | Användbarhet / HCI | 5 iterativa delprocesser; kontextanalys, kravspecifikation och användarbaserad prototypsevaluering |
| **UDL & UDI** | McGuire et al. (2006) | Inkluderande pedagogik | Proaktiv tillgänglighet; 3 UDL-kvaliteter & 9 UDI-principer för barriärfri undervisning |
| **4C/ID-modellen** | van Merriënboer (2018) | Komplex instruktion | Helhetsuppgifter (whole-tasks), stödjande info (icke-rutin), procedurinfo (rutin) & deluppgiftsträning |
| **ADDIE & ISD** | Allen (2006) | Utbildningssystem | 5 faser (Analysis, Design, Develop, Implement, Evaluate) inbäddade i organisatorisk kvalitetssäkring |
| **First Principles** | Merrill (2002); Margaryan | Instruktionsteori | Problemcentrerad cykel: Aktivering $\rightarrow$ Demonstration $\rightarrow$ Tillämpning $\rightarrow$ Integration (+5 e-lärande) |
| **Constructive Alignment** | Biggs (1996) | Konstruktivistisk pedagogik | Trevägslänkning mellan ILOs, TLAs och ATs med SOLO-taxonomins kognitiva nivåer |
| **Learning by Design** | Kalantzis & Cope (2010) | Multiliterapedagogik | Läraren som designer; vävning över 8 kunskapsprocesser (Erfara, Begreppsliggöra, Analysera, Tillämpa) |
| **Autentiska Lärmiljöer** | Herrington & Oliver (2000)| Situerat lärande | 9 kritiska egenskaper: autentisk kontext/aktivitet, expertmodellering, artikulering, coaching, integrerad bedömning |
| **Kirkpatrick-modellen** | Chang & Chen (2014) | Utbildningsevaluering | 4 utvärderingsnivåer: Reaktion, Lärande, Beteende (överföring) och Resultat (ROI/ROE) |
| **Formativ Utvärdering** | Weston et al. (1995) | Formativ ID-evaluering | Datainsamling och Revision över Deltagare (Novis/Expert), Roller, Metoder och Situationer |
| **Lärgap & Minnesdesign** | Dirksen (2016) | Användarcentrerat lärande | Diagnostik av 5 lärgap (Kunskap, Färdighet, Motivation, Vana, Miljö) & kognitiv minnes/elefantdesign |

