// Banca de întrebări. id unic, grades = gradele pentru care se aplică, cat = electrotehnica | legislatie | norme | protectia
// a = indexul răspunsului corect (0..2). Înlocuiește/extinde cu banca reală.
window.QUESTIONS = [
 {
  "id": "s001",
  "grades": [
   "I",
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Suma forţelor electromotoare ale unui sistem trifazat simetric este:",
  "o": [
   "zero.",
   "egală cu t.e.m. dintr-o fază.",
   "de trei ori t.e.m. dintr-o fază."
  ],
  "a": 0,
  "e": "Cele trei t.e.m. au aceeași valoare efectivă și sunt defazate cu 120°. Fazorii formează un triunghi echilateral închis, deci e1+e2+e3 = 0 în orice moment. De aceea, la sarcină simetrică în stea, curentul prin nul este zero."
 },
 {
  "id": "s002",
  "grades": [
   "I",
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Energia electrică reactivă:",
  "o": [
   "este o energie electrică complementară, care serveşte la magnetizarea bobinajelor.",
   "se poate transforma în energie mecanică.",
   "se poate transforma în energie luminoasă."
  ],
  "a": 0,
  "e": "Energia reactivă (kVArh) nu produce lucru mecanic, căldură sau lumină, ci întreține câmpurile magnetice (motoare, transformatoare) și electrice (condensatoare). Doar energia activă se transformă în lucru mecanic, căldură sau lumină. Se compensează cu baterii de condensatoare pentru a crește cos φ."
 },
 {
  "id": "s003",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "norme",
  "q": "Un separator pe un circuit de înaltă tensiune poate fi manevrat:",
  "o": [
   "sub tensiune şi cu curent.",
   "fără curent, fără tensiune sau sub tensiune, fără curent.",
   "cu curent fără tensiune."
  ],
  "a": 1,
  "e": "Separatorul nu are cameră de stingere a arcului, deci nu poate întrerupe sau stabili curent de sarcină. Se manevrează doar fără curent (poate fi sub tensiune). La deconectare: întâi întreruptorul, apoi separatoarele. La conectare: întâi separatoarele, apoi întreruptorul."
 },
 {
  "id": "s004",
  "grades": [
   "I",
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Curentul rezultat prin aplicarea unei tensiuni nesinusoidale la bornele unui condensator este:",
  "o": [
   "sinusoidal.",
   "mult mai deformat decât tensiunea care i-a dat naştere.",
   "mai puţin deformat decât tensiunea care i-a dat naştere."
  ],
  "a": 1,
  "e": "Xc = 1/(nωC) scade cu rangul armonicii n, deci armonicile superioare sunt amplificate în curent. La bobină (XL = nωL) este invers: curentul este mai puțin deformat. Rezistorul păstrează forma."
 },
 {
  "id": "s005",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Atunci când se compensează energia electrică reactivă prin baterii de condensatoare, tensiunea în reţeaua electrică:",
  "o": [
   "scade.",
   "crește.",
   "nu se modifică."
  ],
  "a": 1,
  "e": "Compensarea reduce curentul reactiv, deci scad căderile de tensiune pe linii și transformatoare. Rezultatul este o tensiune mai mare la consumator."
 },
 {
  "id": "s006",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Într-un conductor curentul alternativ are densitatea:",
  "o": [
   "mai mare în centrul conductorului.",
   "uniformă.",
   "mai mare la periferia conductorului."
  ],
  "a": 2,
  "e": "Efectul pelicular (skin): curentul alternativ se concentrează la suprafața conductorului, iar rezistența efectivă crește cu frecvența."
 },
 {
  "id": "s007",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Forţa care se exercită între două conductoare străbătute de curenţi electrici se numeşte:",
  "o": [
   "forţă magnetomotoare.",
   "forţă electrocinetică.",
   "forţă electrodinamică."
  ],
  "a": 2,
  "e": "Forța electrodinamică. Conductoare paralele cu curenți de același sens se atrag, iar cu sensuri opuse se resping. La scurtcircuit, forțele dintre barele colectoare devin foarte mari."
 },
 {
  "id": "s008",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Teoremele (formulele) Biot-Savart-Laplace se referă la:",
  "o": [
   "forţa electromagnetică.",
   "intensitatea câmpului magnetic produs de un curent care circulă printr-un conductor.",
   "forţa exercitată între două conductoare paralele parcurse de curenţi."
  ],
  "a": 1,
  "e": "Biot-Savart-Laplace permite calculul intensității câmpului magnetic produs de un element de conductor parcurs de curent. Forța dintre conductoare ține de legea Ampère/forța electrodinamică."
 },
 {
  "id": "s009",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Curentul produs într-un circuit care conţine elemente neliniare şi care este alimentat cu o tensiune sinusoidală este:",
  "o": [
   "întotdeauna nesinusoidal.",
   "întotdeauna sinusoidal.",
   "nesinusoidal sau sinusoidal, depinde de natura elementelor neliniare."
  ],
  "a": 2,
  "e": "Elementele neliniare (redresoare, bobine saturate) deformează de regulă curentul, dar nu în toate cazurile. Depinde de natura elementului neliniar."
 },
 {
  "id": "s010",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Funcţionarea contoarelor de inducţie are la bază:",
  "o": [
   "curenţii turbionari.",
   "efectul termic al curentului electric.",
   "forţa electrostatică."
  ],
  "a": 0,
  "e": "Câmpul magnetic alternativ induce curenți turbionari în discul de aluminiu. Interacțiunea lor cu fluxul creează cuplul motor, proporțional cu energia consumată."
 },
 {
  "id": "s011",
  "grades": [
   "III",
   "IV"
  ],
  "cat": "norme",
  "q": "Dacă la un circuit al unei staţii de 6 sau 20 kV care funcţionează cu neutrul izolat apare o punere netă la pământ, tensiunea faţă de pământ a celorlalte două faze:",
  "o": [
   "scade de 1,41 ori.",
   "rămâne constantă.",
   "creşte de 1,73 ori."
  ],
  "a": 2,
  "e": "Cu neutrul izolat, la punerea la pământ a unei faze, fazele sănătoase ajung la tensiunea de linie față de pământ. Creșterea este de √3 ≈ 1,73 ori."
 },
 {
  "id": "s012",
  "grades": [
   "II",
   "III",
   "IV"
  ],
  "cat": "electrotehnica",
  "q": "Regimul deformant este un regim energetic în care:",
  "o": [
   "undele de curent şi tensiune nu sunt periodice.",
   "undele de curent şi de tensiune sunt ambele periodice şi nesinusoidale.",
   "undele de curent şi tensiune sunt periodice iar una este nesinusoidală."
  ],
  "a": 1,
  "e": "Regim deformant: curentul și tensiunea sunt periodice, dar nesinusoidale, deci conțin armonici."
 }
];
