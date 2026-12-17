# Sammanställning av Vetenskapliga Teorier, Modeller och Teoretiska Ramverk
**Kurs: VAK Del 2 (Linnéuniversitetet)**  
*Detta dokument innehåller en komplett och strukturerad översikt över samtliga vetenskapliga teorier, modeller, begrepp och författare från kursmaterialet. Dokumentet är utformat för att ge både människor och AI-system en exakt och entydig förståelse för vilka teoretiska modeller som behandlas.*

---

## 1. Kognitionsvetenskap & Minnesarkitektur (Cognitive Science & Memory Architecture)

### 1.1 Tre-minnesmodellen & Minnesarkitektur
* **Centrala författare:** Baddeley & Hitch (1974), Atkinson & Shiffrin (1968), Cowan (2014, 2016).
* **Teoretisk beskrivning:** Människans kognitiva arkitektur delas in i tre huvudsakliga komponenter:
  1. **Sensoriskt minne:** Registrerar intryck från miljön; det mesta filtreras bort.
  2. **Arbetsminne (Working Memory):** Medvetandets "arbetsbänk" med mycket begränsad kapacitet och varaktighet. Bearbetar 3–5 enheter samtidigt.
  3. **Långtidsminne (Long-Term Memory):** Obegränsat lagringsutrymme där kunskap organiseras i kognitiva *scheman*.
* **Tillämpning för AI-igenkänning:** När en text analyserar glömskekurvor, begränsad kognitiv kapacitet under lektioner kontra bestående minne inför prov, avses denna grundläggande informationsbearbetningsmodell.

### 1.2 Cognitive Load Theory (CLT / Kognitiv Belastningsteori)
* **Centrala författare:** John Sweller (1988, 2009), Kirschner & Hendrick (2020), Lovell (2020), Perry et al. (2021).
* **Teoretisk beskrivning:** Lärande sker genom konstruktion och automatisering av scheman i långtidsminnet. Eftersom arbetsminnet har begränsad kapacitet måste den totala kognitiva belastningen optimeras genom tre typer av belastning:
  1. **Intrinsic Load (Inneboende belastning):** Bestäms av materialets/uppgiftens naturliga komplexitet och *elementinteraktivitet* (hur många element som måste bearbetas samtidigt).
  2. **Extraneous Load (Ovidkommande belastning):** Belastning orsakad av dåligt utformad instruktion, instruktionsbrus, *split-attention effect* (splittrad uppmärksamhet) eller *redundancy effect* (överflödig information). Ska minimeras.
  3. **Germane Load (Relevant/Gynnsam belastning):** Den kognitiva resurssatsning som faktiskt ägnas åt schemakonstruktion och integrering i långtidsminnet. Ska optimeras.
* **Instruktionella effekter & stödmodeller:**
  * **Worked Examples Effect (Lösta exempel):** Att studera färdiga lösningar avlastar arbetsminnet jämfört med oguidade problemlösningsförsök hos nybörjare.
  * **Fading / Scaffolding:** Stegvis avtrappning av stöd från fullständigt lösta exempel till delvis lösta exempel (*partially worked examples*) och slutligen självständig problemlösning.
  * **Expertise Reversal Effect:** Instuderingsstöd som hjälper nybörjare kan hämma och belasta mer avancerade elever (experter).

### 1.3 Retrieval Practice & Test-Enhanced Learning (Minnesåterkallning)
* **Centrala författare:** Linderoth & Jemstedt (2024, s. 185–207), Roediger & Butler (2011), Bjork & Bjork (1992), Rowland (2014), Agarwal (2017, 2024), Perry et al. (2021).
* **Teoretisk beskrivning:** 
  * **Återexponering (Re-reading/Re-studying):** Att möta information igen (läsa om boken, lyssna på genomgång) ger en känsla av bekantskap (erkännande), men är ineffektivt för långsiktigt lärande.
  * **Minnesåterkallning (Retrieval Practice):** Att aktivt försöka hämta information från långtidsminnet till arbetsminnet utan hjälpmedel. Aktiverar och stärker minnesspåren (*retrieval cues*) och omorganiserar kunskapen.
  * **Desirable Difficulties (Önskvärda svårigheter) (Bjork & Bjork):** Den mentala ansträngningen som krävs vid svår men lyckad återkallning förankrar kunskapen djupare än lätt tillgänglig återexponering.
  * **Low-Stakes Testing (Icke-betygsgrundande övningstest):** Testning använd som *lärande aktivitet* snarare än summativ bedömning. Minskar provångest och ökar elevers *self-efficacy*.
  * **Praktiska klassrumsmetoder:**
    * *Exit Tickets / Mini-whiteboards:* Omedelbar diagnostisk återkoppling efter lektion.
    * *Brain Dumps (Fritt återkallande):* Elever skriver ned allt de minns utan styrande frågor.
    * *Fundera-Diskutera-Dela (EPA - En-Par-Alla):* Enskild minnesåterkallning i "Fundera"-fasen innan par-diskussion.
    * *Leitnersystemet / Flashcards:* Organisering av frågekort där svåra kort repeteras oftare och lätta kort med ökande tidsintervall.

### 1.4 Spaced Practice / Spaced Learning (Fördelad Inlärning & Spridd Repetition)
* **Centrala författare:** Ebbinghaus (glömskekurvan), Perry et al. (2021), Linderoth & Jemstedt (2024), Källkvist (2020/2026, Inspelad föreläsning 3).
* **Teoretisk beskrivning:** Repetitionstillfällen fördelas över tid (t.ex. lektionsslut, 1 vecka, 1 månad) istället för att samlas tätt ihop (*massed practice/cramming*). Varje återkallningstillfälle återställer och plattar ut glömskekurvan, vilket gör minnesspåren mer varaktiga.

---

## 2. Undervisningsmodeller & Didaktiska Traditioner (Instructional Models & Paradigms)

### 2.1 Direct Instruction (DI / Direkt Undervisning - Engelmann-traditionen)
* **Centrala författare:** Siegfried Engelmann, Wesley Becker, Stockard et al. (2018), van Merriënboer & Kirschner (4C/ID-modellen).
* **Teoretisk beskrivning:** 
  * Grundar sig på antagandet att *alla elever kan lära sig om undervisningen är välutformad och entydig*.
  * Bygger på noggrann logisk analys av begrepp, strikt sekvensering, skriptade lektioner, korta kuggfrågor/körsvar och kontinuerlig framstegskontroll (*Mastery learning* - elever går vidare först när delsmoment bemästrats).
  * *Tracked design:* Isolerade färdigheter tränas först enskilt och förs sedan samman i komplexa tillämpningar.
* **Empiriskt stöd:** Stockard et al. (2018) meta-analys på 50 års forskning (328 studier, 3 000+ effekter) visar stabila, positiva effektstorlekar (ES ~0.54) inom läsning, matematik, språk och stavning tvärs över alla elevgrupper.

### 2.2 Inquiry-Based Instruction (IBI / Undersökande Arbetssätt)
* **Centrala författare:** de Jong et al. (2023), Minner et al. (2010), Pedaste et al. (2015), Slotta & Linn (WISE).
* **Teoretisk beskrivning:** Elever bygger förståelse genom att aktivt formulera hypoter, undersöka data/simuleringar, tolka evidens och dra slutsatser. Eleverna har hög *epistemisk agens* (ansvar för kunskapsskapandet).
* **Krav på stöttning (*Guided Inquiry*):** Oguided/fri upptäckt (*un-guided discovery*) misslyckas ofta på grund och av kognitiv överbelastning. Effektiv IBI kräver strukturerade faser (inquiry cycle) och tillhandahållen stöttning (*scaffolding*).

### 2.3 Syntesen mellan DI och IBI ("The Sweet Spot")
* **Centrala författare:** de Jong et al. (2023), Inspelad föreläsning 1 (Eckert), Kapur (Productive Failure), Schwartz & Bransford (Preparation for Future Learning).
* **Teoretisk modell:** Bryter ned den ideologiska polariseringen mellan DI och IBI.
  * *DI är bäst för:* Grundläggande fakta, procedurer, isolerade operationer och att bygga nödvändiga förkunskaper (*telling before inquiry*).
  * *IBI är bäst för:* Komplex begreppsförståelse, ill-strukturerade problem, kritisk granskning och överföring/generalisering (*transfer*).
  * *Kombinationsmodeller:* 
    1. *Productive Failure / Preparation for Future Learning:* Elever kämpar med ett undersökande problem först (aktiverar scheman), vilket gör dem mottagliga för direkt undervisning efteråt.
    2. *Inquiry med "Just-in-Time" DI:* Direkt förklaring ges precis när eleven möter ett kognitivt hinder under sin undersökning.

---

## 3. Ramverk för Undervisningsskicklighet & Lärande (Teaching Competence Frameworks)

### 3.1 Mångdimensionell Modell för Undervisningsskicklighet
* **Centrala författare:** Jan Håkansson & Daniel Sundberg (2020, 2023).
* **Teoretisk beskrivning:** Lärarkompetens och undervisningskvalitet kan inte reduceras till enkla checklistor eller enstaka metoder. Det är en helhet av tre överlappande dimensioner:
  1. **Kognitiv/Didaktisk dimension:** Ämneskompetens, didaktisk analys, hantering av kognitiv belastning, diagnostik och anpassning efter långtidsminnets behov.
  2. **Social/Relationell dimension:** Klassrumsledning, skapa trygghet, dialog och stöd i den sociala kontexten.
  3. **Etisk/Moralisk dimension:** Lärarens yrkesetiska ansvar för alla elevers inkludering, utveckling och rättvisa förutsättningar inför bedömning.

### 3.2 Undervisningens Fyra Teoriperspektiv (Håkansson & Sundberg, 2020)
* **Behaviorism:** Inriktas på observerbart beteende, omedelbar feedback, förstärkning och stimulans-respons-mönster (relevant för snabb rättning av quiz och rutinbildning).
* **Kognitivism:** Inriktas på inre mentala processer, kognitiv arkitektur (arbetsminne/långtidsminne), schemakonstruktion och aktiv återkallning.
* **Pragmatism (John Dewey):** Inriktas på handlingsburen, funktionell kunskap (*learning by doing*), där kunskap prövas och blir meningsfull i praktisk handling.
* **Sociokulturellt perspektiv (Vygotskij):** Inriktas på att lärande sker i socialt samspel via medierande verktyg (språk, symboler, digitala redskap), zonen för närmaste utveckling (ZPD) och stödställningar (*scaffolding*).

### 3.3 Kunskapstyper & Motivation
* **Kunskapstyper (Håkansson & Sundberg, 2020, kap 4):**
  1. *Faktaorienterad kunskap:* Isolerade fakta, glosor, begrepp (mäts effektivt med korta flervalsfrågor/quiz).
  2. *Procedurell kunskap:* Kunskap om *hur* man utför en process/metod (t.ex. ekvationslösning, programmeringssats; kräver stegvisa *worked examples* och mini-whiteboards).
  3. *Självreglerad/Metakognitiv kunskap:* Elevens förmåga att värdera och styra sitt eget lärande (stärks av självrättande quiz och Leitner-systemet).
* **Motivation & Self-Efficacy:** Albert Banduras begrepp *self-efficacy* (tilltro till den egna förmågan). Lågpresterande övningstest (*low-stakes testing*) bygger upp elevernas tilltro när de ser sina egna framsteg över tid, vilket minskar testångest.

---

## 4. Variationsteorin & Ämnesdidaktik (Variation Theory & Subject Didactics)

### 4.1 Variationsteorin (Variation Theory of Learning)
* **Centrala författare:** Ference Marton, Angelika Kullberg, Åke Ingerman et al. (2024).
* **Teoretisk beskrivning:** Lärande innebär en förändrad uppfattning eller förmåga att urskilja specifika dimensioner av ett fenomen.
  * **Lärandeobjekt (Object of Learning):** Det specifika kunnande eller den förståelse som ska erövras (inte aktiviteten i sig).
    * *Avsett lärandeobjekt:* Vad läraren planerar att eleverna ska lära sig.
    * *Genomfört lärandeobjekt:* Det som faktiskt iscensätts i klassrumsinteraktionen.
    * *Levt lärandeobjekt:* Vad eleverna faktiskt uppfattar och tar med sig.
  * **Kritiska aspekter (Critical Aspects):** De aspekter eller "tröskelbegrepp" av lärandeobjektet som eleverna ännu inte har urskiljt, men som är helt nödvändiga för att förstå helheten. Måste identifieras via elevdata.
  * **Variationsmönster (Patterns of Variation):** För att en elev ska urskilja en kritisk aspekt måste den varieras medan andra aspekter hålls konstanta:
    * *Kontrast (Contrast):* Jämföra A med icke-A (t.ex. kontrastera `=` med `==` i Python, eller $x = 5$ med $x = x + 1$).
    * *Separation:* Isolera en specifik aspekt.
    * *Generalisering:* Visa aspekten i flera olika kontexter.
    * *Fusion:* Samordna flera kritiska aspekter samtidigt.

---

## 5. Forskningslitteracitet & Vetenskapsteoretiska Traditioner

### 5.1 Skolforskningsinstitutets Ramverk för Forskningslitteracitet (2020:01 / 2022b)
* **Centrala författare:** Skolforskningsinstitutet (Linda Ekström et al.), Sven Persson (2017), Gert Biesta (2007), Margareta Serder (2020).
* **Forskningslitteracitet:** Förmågan att förstå, kritiskt värdera och använda vetenskaplig kunskap i ett specifikt pedagogiskt sammanhang.
* **Tre Nivåer i Vetenskaplig Kunskap:**
  1. *Kunskapsintresse* (Vad studien vill erbjuda kunskap om).
  2. *Metod/Ansats* (Hur datan samlas in och analyseras).
  3. *Utgångspunkter & Förutsättningar* (Vilka antaganden och begränsningar som gäller).

### 5.2 De Två Huvudsakliga Forskningspedagogiska Traditionerna
1. **Förklaringsorienterad tradition (Kvantitativ / Kausalitet):**
   * *Mål:* Identifiera orsak-verkan-samband, effekter och generella mönster.
   * *Metoder:* RCT (randomiserade kontrollerade studier), kvasi-experimentella interventioner, korrelationsstudier (PISA).
   * *Begrepp:* Interventionsgrupp, kontrollgrupp, effektstorlek (Cohen's $d$), statistisk signifikans, kausalitet.
2. **Förståelseorienterad tradition (Kvalitativ / Hermeneutik / Fenomenologi):**
   * *Mål:* Skapa djupgående förståelse för människors handlingar, upplevelser, meningsskapande och livsvärldar.
   * *Metoder:* Etnografi, deltagande observationer, kvalitativa djupintervjuer, klassrumsanalys.
   * *Begrepp:* Kontextberoende, begreppsutveckling, mönsterigenkänning, mättnad, transparens, tolkningstrovärdighet.
3. **Flermetodsforskning (Mixed Methods):** Kombinerar kvantitativa och kvalitativa metoder för att besvara komplexa frågor (t.ex. mäta en effekt OCH förstå mekanismerna bakom den).
4. **Intelligent Problemlösning (Biesta / Serder):** Forskning ger inga mekaniska recept eller slutgiltiga sanningar för hur en lärare ska agera. Forskningskunskap utgör ett underlag för lärarens *intelligenta problemlösning* i klassrummet när den vägs samman med beprövad erfarenhet och lokal elevdata.

---

## 6. Computational Thinking & Mönster i Programmeringsundervisning

### 6.1 Datalogiskt Tänkande i Tidiga År (Scratch JR / Python)
* **Centrala författare:** Andreas Eckert et al. (Inspelad föreläsning 4), Braun & Clarke (2006 - Tematisk analys).
* **Teoretisk beskrivning:**
  * **Abstraktions- och nedbrytningsspiralen (AD-spiralen):** Lärandeprocess där elever rör sig mellan lager av abstraktion – från en pappersplan/historia till funktionell kod.
  * **Handlingmönster hos elever vid programmering:**
    1. **Plan-driven (Planstyrt mönster):** Eleverna arbetar utifrån en förutbestämd algoritmisk strategi och pappersplan (sekventiellt tänkande, "first plan, then code").
    2. **In-the-moment (Stundstyrt/Spontant mönster):** Eleverna klickar och testar kodblock spontant i stunden utan en övergripande sekventiell plan.
  * **Didaktisk relevans:** Visar hur kvalitativ teoretisk analys hjälper läraren att synliggöra vad elever faktiskt gör när de interagerar med visuell eller textbaserad kod, samt hur läraren kan stötta övergången från spontant klickande till planstyrd algoritmisk förståelse.

---
*Filen har sparats som `/workspace/out/vetenskapliga_teorier_och_modeller.md` och finns tillgänglig för export eller vidare bearbetning av AI-modeller.*
