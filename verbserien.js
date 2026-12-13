'use strict';
// Jedes Feld hat einen überprüfbaren Lösungsschlüssel und eine fachliche Erklärung.
const personChoices=['1. Person','2. Person','3. Person'];
const numberChoices=['Singular','Plural'];
const tenseChoices=['Präsens','Präteritum','Perfekt','Plusquamperfekt','Futur I','Futur II'];
const voiceChoices=['Aktiv','Passiv'];
const moodChoices=['Indikativ','Konjunktiv I','Konjunktiv II','Imperativ'];
const textField=(label,answer,why,alternatives=[])=>({label,answer,why,alternatives});
const selectField=(label,answer,choices,why)=>({label,answer,choices,why,alternatives:[]});
const verbProfile=(context,person,number,tense,voice,why)=>({context,instruction:'Bestimme die Merkmale der genannten Verbgruppe.',fields:[
 selectField('Person',person,personChoices,why[0]),selectField('Numerus',number,numberChoices,why[1]),selectField('Tempus',tense,tenseChoices,why[2]),selectField('Handlungsart',voice,voiceChoices,why[3]),selectField('Modus','Indikativ',moodChoices,'Der Satz stellt den Vorgang als Tatsache dar. Die Verbform steht im Indikativ.')]});
const verbSeries=[
 {id:'verbprofil',title:'Verben im Text bestimmen',goal:'Person · Numerus · Tempus · Aktiv/Passiv · Modus',minutes:'3–4',rule:'Bestimme zuerst Subjekt und konjugierte Form. Für Tempus und Passiv brauchst du die ganze Verbgruppe.',steps:[
 verbProfile('Wir haben die Kisten getragen. Danach haben wir Pause gemacht. Bestimme: «haben getragen».','1. Person','Plural','Perfekt','Aktiv',['Das Subjekt «wir» steht in der 1. Person.','«Wir» bezeichnet mehrere Personen: Plural.','«Haben» im Präsens + Partizip II «getragen» bildet das Perfekt.','Das Subjekt «wir» bezeichnet die Personen, die die Kisten tragen.']),
 verbProfile('Die Brücke war repariert worden. Jetzt wurde sie wieder geöffnet. Bestimme: «war repariert worden».','3. Person','Singular','Plusquamperfekt','Passiv',['Das Subjekt «die Brücke» lässt sich durch «sie» ersetzen: 3. Person.','«Die Brücke» ist ein einzelnes Bauwerk: Singular.','An «war … worden» erkennst du das Plusquamperfekt im Vorgangspassiv.','An der Brücke wurde etwas gemacht. Die Form «repariert worden» zeigt das Vorgangspassiv.']),
 verbProfile('Du reparierst das Fahrrad. Ich halte die Lampe. Bestimme: «reparierst».','2. Person','Singular','Präsens','Aktiv',['Das Pronomen «du» steht in der zweiten Person. Die Endung -st passt dazu.','«Du» spricht eine einzelne Person an: Singular.','Die einfache Form «reparierst» steht im Präsens.','Das Subjekt «du» führt die Reparatur aus: Aktiv.'])]},
 {id:'zeitformen',title:'Alle sechs Zeitformen erkennen',goal:'Tempus aus der ganzen Verbgruppe bestimmen',minutes:'2–3',rule:'Die Hilfsverben gehören dazu: wird gelesen haben = Futur II; hatte gelesen = Plusquamperfekt.',steps:[
 {context:'Drei Formen, derselbe Vorgang.',instruction:'Bestimme jeweils das Tempus.',fields:[
 selectField('Ich lese den Brief.','Präsens',tenseChoices,'Die Form «lese» ist die einfache Präsensform von «lesen».'),
 selectField('Ich las den Brief.','Präteritum',tenseChoices,'Die Form «las» ist die starke Präteritumform. Ein Hilfsverb ist nicht nötig.'),
 selectField('Ich habe den Brief gelesen.','Perfekt',tenseChoices,'Die Form «habe» + Partizip II «gelesen» bildet das Perfekt.')]},
 {context:'Achte jetzt besonders auf die Hilfsverben.',instruction:'Bestimme wieder jeweils das Tempus.',fields:[
 selectField('Ich hatte den Brief gelesen.','Plusquamperfekt',tenseChoices,'Die Form «hatte» steht im Präteritum. Zusammen mit «gelesen» bildet es das Plusquamperfekt.'),
 selectField('Ich werde den Brief lesen.','Futur I',tenseChoices,'Die Form «werde» + Infinitiv «lesen» bildet Futur I.'),
 selectField('Ich werde den Brief gelesen haben.','Futur II',tenseChoices,'Die Form «werde» + Partizip II + «haben» bildet Futur II. Es bezeichnet hier einen zukünftig abgeschlossenen Vorgang.')]}]},
 {id:'modi',title:'Indikativ, Konjunktiv und Imperativ',goal:'Indikativ · Konjunktiv I · Konjunktiv II · Imperativ',minutes:'2',rule:'Aussage: Indikativ. Berichtete Rede: häufig Konjunktiv I. Gedachtes oder Irreales: Konjunktiv II. Aufforderung: Imperativ.',steps:[
 {context:'Erkenne die Aussageabsicht und die Verbform.',instruction:'Bestimme den Modus der genannten Form.',fields:[
 selectField('Mia kommt heute. → «kommt»','Indikativ',moodChoices,'Die Form «kommt» ist hier eine Feststellung im Indikativ.'),
 selectField('Tom berichtet, Mia komme heute. → «komme»','Konjunktiv I',moodChoices,'Die Form «komme» steht hier in der dritten Person Singular des Konjunktivs I. Die Form kennzeichnet indirekte Rede.')]},
 {context:'Wunsch oder Aufforderung?',instruction:'Bestimme den Modus.',fields:[
 selectField('Wenn Mia doch heute käme! → «käme»','Konjunktiv II',moodChoices,'Mit «käme», dem Konjunktiv II von «kommen», drückst du hier einen Wunsch aus.'),
 selectField('Komm bitte heute, Mia! → «Komm»','Imperativ',moodChoices,'«Komm» fordert die angesprochene Person zu etwas auf: Imperativ Singular.')]}]},
 {id:'zeitfolge',title:'Zeitfolge anwenden & verbessern',goal:'Vorzeitigkeit und Gleichzeitigkeit unterscheiden',minutes:'2–3',rule:'Bei einer Erzählung im Präteritum steht ein ausdrücklich früherer Vorgang häufig im Plusquamperfekt. Gleichzeitigkeit braucht keinen Zeitsprung.',steps:[
 {context:'Nachdem Nora den Brief ___, ging sie zur Post.',instruction:'Das Schreiben war vor dem Gang zur Post abgeschlossen. Ergänze «schreiben» im Plusquamperfekt.',fields:[textField('Früherer Vorgang','geschrieben hatte','Der Gang steht im Präteritum («ging»). Das vorher abgeschlossene Schreiben steht im Plusquamperfekt. Im Nebensatz steht «hatte» am Ende.')]},
 {context:'Nachdem Leo gegessen hat, ging er spazieren.',instruction:'Erzähle durchgehend in der Vergangenheit. Ersetze «gegessen hat» durch das Plusquamperfekt.',fields:[textField('Korrigierte Verbgruppe','gegessen hatte','Das Essen war vor dem Spaziergang abgeschlossen. In dieser Vergangenheitserzählung passt «gegessen hatte» (Plusquamperfekt).')]},
 {context:'Während ich las, ___ meine Schwester Musik. Beides geschah gestern zur selben Zeit.',instruction:'Wähle die Form, die beide Vorgänge gleichzeitig auf derselben Zeitebene ausdrückt.',fields:[selectField('Gleichzeitiger Vorgang','hörte',['hatte gehört','hörte','wird hören'],'Die Formen «las» und «hörte» stehen beide im Präteritum. Mit «hatte gehört» läge das Musikhören zeitlich davor.')]}]},
 {id:'partizipien',title:'Beide Partizipien bilden',goal:'Partizip Präsens (I) und Partizip Perfekt (II)',minutes:'2–3',rule:'Partizip I meist: Infinitiv + d. Partizip II: schwach oft ge-…-t, stark oft ge-…-en; bei be-, ver- und -ieren ohne ge-.',steps:[
 {context:'Verb: lachen',instruction:'Schreibe beide Partizipien in der ungebeugten Form.',fields:[textField('Partizip Präsens / Partizip I','lachend','Infinitiv «lachen» + d = lachend.'),textField('Partizip Perfekt / Partizip II','gelacht','Das schwache Verb «lachen» bildet das Partizip II mit «ge-» und «-t».')]},
 {context:'Verb: schreiben',instruction:'Bilde beide Partizipien.',fields:[textField('Partizip Präsens / Partizip I','schreibend','Hänge an «schreiben» ein «d» an. So entsteht «schreibend».'),textField('Partizip Perfekt / Partizip II','geschrieben','Beim starken Verb «schreiben» wechselt «ei» zu «ie». Das Partizip II endet auf «-en».')]},
 {context:'Zwei typische Ausnahmen beim Partizip II.',instruction:'Trage jeweils das Partizip Perfekt ein.',fields:[textField('besuchen → Partizip II','besucht','Die untrennbare Vorsilbe be- verhindert ge-: besucht.'),textField('reparieren → Partizip II','repariert','Verben auf -ieren bilden das Partizip II ohne ge-: repariert.')]}]},
 {id:'konjugation',title:'Verben passend konjugieren',goal:'Person und Numerus mit Zeit und Modus verbinden',minutes:'2–3',rule:'Prüfe Person, Zahl und Zeit einzeln. Starke Verben können den Stamm wechseln: lesen → du liest; gehen → wir gingen.',steps:[
 {context:'Zwei Präsensformen.',instruction:'Ergänze nur die fehlende Verbform.',fields:[textField('lesen · du ___ · Präsens','liest','Bei «du» wechselt lesen von e zu ie: du liest.'),textField('sein · ihr ___ · Präsens','seid','Die 2. Person Plural von «sein» lautet «ihr seid». Die Präposition «seit» bezeichnet dagegen einen zeitlichen Ausgangspunkt.')]},
 {context:'Vergangenheit mit und ohne Hilfsverb.',instruction:'Gib nur die fehlenden Verbformen ein. Trenne die beiden Teile des Perfekts durch ein Leerzeichen.',fields:[textField('gehen · wir ___ · Präteritum','gingen','Das starke Verb «gehen» hat im Präteritum den Stamm «ging-». Bei «wir» kommt «-en» hinzu.'),textField('fahren · Du ___ nach Bern ___. (Perfekt)','bist gefahren','Bei dieser Fahrt zu einem Ziel bildet «fahren» das Perfekt mit «sein». Der Satz lautet «Du bist nach Bern gefahren.»')]},
 {context:'Eine Aufforderung an mehrere Personen.',instruction:'Bilde den Imperativ im Plural.',fields:[textField('nehmen · ___ bitte Platz! · ihr-Form','Nehmt','Am Satzanfang schreibst du die Aufforderung gross. Aus «ihr nehmt» wird «Nehmt bitte Platz!»')]}]},
 {id:'aktiv-passiv',title:'Aktiv ↔ Passiv umformen',goal:'Beide Richtungen bei gleicher Zeit',minutes:'3–4',rule:'In diesen Sätzen wird das Akkusativobjekt des Aktivsatzes zum Subjekt des Passivsatzes. Zeit beibehalten: repariert → wird repariert; hat repariert → ist repariert worden.',steps:[
 {context:'Der Gärtner pflanzt den Baum.',instruction:'Schreibe im Vorgangspassiv (Präsens). Beginne mit «Der Baum» und nenne den Gärtner mit «von».',fields:[textField('Passivsatz','Der Baum wird vom Gärtner gepflanzt.','Aus «den Baum» wird das Subjekt «der Baum». Präsens Passiv: wird + gepflanzt. Die Kurzform «vom» steht für «von dem».',['Der Baum wird von dem Gärtner gepflanzt.'])]},
 {context:'Die Mechanikerin hat den Motor repariert.',instruction:'Schreibe im Vorgangspassiv (Perfekt). Beginne mit «Der Motor» und nenne die Mechanikerin mit «von».',fields:[textField('Passivsatz','Der Motor ist von der Mechanikerin repariert worden.','Perfekt Passiv: ist + repariert + worden. Mit «wurde repariert» stünde der Satz im Präteritum.') ]},
 {context:'Der Brief wurde von der Sekretärin geschrieben.',instruction:'Schreibe im Aktiv (Präteritum). Beginne mit «Die Sekretärin».',fields:[textField('Aktivsatz','Die Sekretärin schrieb den Brief.','Die Sekretärin wird zum Subjekt. Die Form «schrieb» behält das Präteritum von «wurde geschrieben» bei.')]},
 {context:'Der Kuchen ist von Paul gebacken worden.',instruction:'Schreibe im Aktiv (Perfekt). Beginne mit «Paul».',fields:[textField('Aktivsatz','Paul hat den Kuchen gebacken.','Das Passivperfekt «ist gebacken worden» wird zum Aktivperfekt «hat gebacken».')]}]},
 {id:'konjunktiv-eins',title:'Konjunktiv I: berichten',goal:'Formen bilden und indirekte Rede verwenden',minutes:'2–3',rule:'Konjunktiv I kennzeichnet häufig indirekte Rede: er habe, sie sei, er komme. Die Form allein behauptet nicht, dass eine Aussage falsch ist.',steps:[
 {context:'Ein Bericht übernimmt Aussagen einer anderen Person.',instruction:'Bilde jeweils die 3. Person Singular Konjunktiv I.',fields:[textField('haben → er ___','habe','Vom Präsensstamm hab-: er habe. «Hat» wäre Indikativ, «hätte» Konjunktiv II.'),textField('sein → sie ___','sei','«Sei» ist die besondere Konjunktiv-I-Form von «sein». «Wäre» ist Konjunktiv II.')]},
 {context:'Lena sagt: «Ich komme morgen.» → Lena sagt, sie ___ morgen.',instruction:'Ergänze die Verbform im Konjunktiv I. Die Perspektive wechselt von «ich» zu «sie».',fields:[textField('Indirekte Rede','komme','3. Person Singular Konjunktiv I: sie komme. So wird Lenas Aussage als berichtete Rede markiert.')]},
 {context:'Tom sagt: «Ich habe den Brief gelesen.» → Tom sagt, er ___ den Brief ___.',instruction:'Bilde die Vergangenheit im Konjunktiv I. Schreibe nur die Verbgruppe.',fields:[textField('Verbgruppe der indirekten Rede','habe gelesen','Die Vergangenheit im Konjunktiv I wird hier mit «habe» + Partizip II gebildet. Das Lesen liegt vor Toms Aussage.')]}]},
 {id:'konjunktiv-zwei',title:'Konjunktiv II: Möglichkeiten',goal:'Irreales, Vergangenheit und Ersatzform',minutes:'2–3',rule:'Konjunktiv II: hätte, wäre, käme. Irreale Vergangenheit: hätte/wäre + Partizip II. Bei nicht unterscheidbarem Konjunktiv I kann Konjunktiv II als Ersatz dienen.',steps:[
 {context:'Wenn ich mehr Zeit ___, ___ ich bei dir.',instruction:'Bilde Konjunktiv II der Gegenwart, ohne «würde».',fields:[textField('haben → ich ___','hätte','Die Bedingung ist nur vorgestellt. Aus dem Präteritum «hatte» wird im Konjunktiv II «hätte».'),textField('sein → ich ___','wäre','Konjunktiv II von «sein»: wäre. Die Form bezeichnet hier etwas nur Gedachtes.')]},
 {context:'Gestern habe ich nicht gelernt. Wenn ich doch mehr ___!',instruction:'Bilde zu «lernen» die irreale Vergangenheit im Konjunktiv II. Nur die Verbgruppe eingeben.',fields:[textField('Irrealer Wunsch zur Vergangenheit','gelernt hätte','Vergangener, nicht erfüllter Wunsch: hätte + gelernt. Im Nebensatz steht «hätte» am Ende.')]},
 {context:'Die Gäste sagen: «Wir kommen später.» → Die Gäste sagen, sie ___ später.',instruction:'Bei «sie kommen» stimmen Konjunktiv I und Indikativ überein. Wähle die eindeutige Ersatzform in der indirekten Rede.',fields:[selectField('Ersatz für den nicht unterscheidbaren Konjunktiv I','kämen',['kamen','kämen','kommen'],'Die Form «kämen» steht im Konjunktiv II. Sie kennzeichnet hier die indirekte Rede und lässt offen, ob die Gäste tatsächlich später kommen.')]}]}
];


const pronounChoices=['Personalpronomen','Possessivpronomen','Reflexivpronomen','Demonstrativpronomen','Relativpronomen','Interrogativpronomen','Indefinitpronomen'];
const caseChoices=['Nominativ','Genitiv','Dativ','Akkusativ'];
const pronounField=(label,answer,why)=>selectField(label,answer,pronounChoices,why);
const caseField=(label,answer,why)=>selectField(label,answer,caseChoices,why);
const pronounSeries=[
 {id:'pronomenarten',group:'pronouns',label:'P1 · Pronomenarten',title:'Sieben Pronomenarten erkennen',goal:'Personal · Possessiv · Reflexiv · Demonstrativ · Relativ · Interrogativ · Indefinit',minutes:'2–3',rule:'Frage nach der Aufgabe des Wortes: Person, Zugehörigkeit, Rückbezug, Hinweis, Relativsatz, Frage oder unbestimmte Angabe. Auch Begleiter wie «mein» werden hier als Possessivpronomen bezeichnet.',steps:[
 {context:'Sie liest mein Buch.',instruction:'Bestimme die Pronomenart der beiden genannten Wörter.',fields:[
 pronounField('«Sie»','Personalpronomen','Am Satzanfang steht «Sie» gross. Gemeint ist hier eine einzelne Person, wie die Verbform «liest» zeigt.'),
 pronounField('«mein»','Possessivpronomen','Das Buch gehört mir. In «mein Buch» zeigt der Begleiter «mein» den Besitz an. Wir zählen solche Begleiter zu den Possessivpronomen.')]},
 {context:'Mara freut sich über die beiden Bücher. «Dieses nehme ich!», sagt sie und zeigt auf eines davon.',instruction:'Bestimme die genannten Pronomen. Achte darauf, auf wen oder was sich das jeweilige Wort bezieht.',fields:[
 pronounField('«sich»','Reflexivpronomen','Die Form «sich» bezieht sich auf das Subjekt Mara zurück: Mara freut sich.'),
 pronounField('«Dieses»','Demonstrativpronomen','Mit «Dieses» zeigt Mara auf ein bestimmtes Buch. Das Pronomen steht anstelle von «dieses Buch».')]},
 {context:'Der Mann, der winkt, ist mein Onkel. Wer kennt ihn?',instruction:'Bestimme «der» direkt vor «winkt» und das Fragewort «Wer».',fields:[
 pronounField('«der» vor «winkt»','Relativpronomen','Dieses «der» leitet den Relativsatz «der winkt» ein und bezieht sich auf «der Mann». Es ist kein Artikel vor einem Nomen.'),
 pronounField('«Wer»','Interrogativpronomen','«Wer» fragt nach einer Person. Es ist ein Fragepronomen.')]},
 {context:'Jemand hat angerufen.',instruction:'Bestimme die Pronomenart von «Jemand».',fields:[
 pronounField('«Jemand»','Indefinitpronomen','«Jemand» bezeichnet eine nicht näher bestimmte Person: unbestimmtes oder Indefinitpronomen.')]}]},
 {id:'vier-faelle',group:'pronouns',label:'P2 · Kasus',title:'Die vier Fälle bestimmen',goal:'Nominativ · Genitiv · Dativ · Akkusativ im Satz',minutes:'2',rule:'Frage mit dem Satz: Wer oder was? Nominativ. Wessen? Genitiv. Wem? Dativ. Wen oder was? Akkusativ. Präpositionen wie «mit» verlangen einen bestimmten Fall.',steps:[
 {context:'Der Hund schläft neben dem Sofa.',instruction:'Bestimme nur den Fall der Wortgruppe «Der Hund».',fields:[
 caseField('«Der Hund»','Nominativ','Wer oder was schläft? Der Hund. Er ist hier das Subjekt und steht im Nominativ.')]},
 {context:'Das Halsband des Hundes ist rot.',instruction:'Bestimme den Fall der Wortgruppe «des Hundes».',fields:[
 caseField('«des Hundes»','Genitiv','Wessen Halsband ist rot? Das Halsband des Hundes. Die Zugehörigkeit steht hier im Genitiv.')]},
 {context:'Ich gehe mit dem Hund spazieren.',instruction:'Bestimme den Fall der Wortgruppe «dem Hund».',fields:[
 caseField('«dem Hund»','Dativ','Die Präposition «mit» verlangt den Dativ: mit wem? Mit dem Hund.')]},
 {context:'Ich sehe den Hund.',instruction:'Bestimme den Fall der Wortgruppe «den Hund».',fields:[
 caseField('«den Hund»','Akkusativ','Wen oder was sehe ich? Den Hund. «Sehen» verlangt hier ein Akkusativobjekt.')]}]},
 {id:'pronomen-kasus',group:'pronouns',label:'P3 · Kombinieren',title:'Pronomenart und Fall zusammen',goal:'Dasselbe Wort nach Art und Kasus bestimmen',minutes:'2–3',rule:'Bestimme zwei Dinge getrennt: Die Pronomenart sagt, welche Aufgabe das Wort hat. Der Kasus ergibt sich aus seiner Rolle im konkreten Satz.',steps:[
 {context:'Niemand kennt die Antwort.',instruction:'Bestimme Art und Fall von «Niemand».',fields:[
 pronounField('Pronomenart von «Niemand»','Indefinitpronomen','«Niemand» bezeichnet keine bestimmte Einzelperson: Es ist ein Indefinitpronomen.'),
 caseField('Fall von «Niemand»','Nominativ','Wer kennt die Antwort? Niemand. Das Subjekt steht hier im Nominativ.')]},
 {context:'Ich sehe dich.',instruction:'Bestimme Art und Fall von «dich».',fields:[
 pronounField('Pronomenart von «dich»','Personalpronomen','«Dich» ist eine Form des Personalpronomens «du». Es bezieht sich hier nicht auf das Subjekt «ich» zurück.'),
 caseField('Fall von «dich»','Akkusativ','Wen sehe ich? Dich. «Dich» ist Akkusativ, «dir» wäre Dativ.')]},
 {context:'Du hilfst mir.',instruction:'Bestimme Art und Fall von «mir».',fields:[
 pronounField('Pronomenart von «mir»','Personalpronomen','«Mir» ist eine Form des Personalpronomens «ich». Das Subjekt ist hier «du»; daher liegt kein Rückbezug auf das Subjekt vor.'),
 caseField('Fall von «mir»','Dativ','Wem hilfst du? Mir. Das Verb «helfen» verlangt den Dativ.')]},
 {context:'Wessen Tasche ist das?',instruction:'Bestimme Art und Fall von «Wessen».',fields:[
 pronounField('Pronomenart von «Wessen»','Interrogativpronomen','«Wessen» fragt nach einer Zugehörigkeit und ist ein Interrogativpronomen.'),
 caseField('Fall von «Wessen»','Genitiv','«Wessen?» ist die Genitivfrage. Mit «Wessen» fragst du hier nach dem Besitzer oder der Besitzerin der Tasche.')]}]},
 {id:'pronomen-fallen',group:'pronouns',label:'P4 · Genau hinschauen',title:'Ähnliche Formen unterscheiden',goal:'Artikel oder Pronomen? Bezug und Fall im Kontext',minutes:'3',rule:'Die Form allein reicht oft nicht: «ihr» kann Personal- oder Possessivpronomen sein. Beim Relativpronomen bestimmt der Relativsatz den Fall, nicht der Fall des Bezugswortes.',steps:[
 {context:'Die Frau, der ich danke, lächelt.',instruction:'Bestimme Art und Fall von «der» im Relativsatz. Das Bezugswort ist «die Frau».',fields:[
 pronounField('Pronomenart von «der»','Relativpronomen','Das Pronomen «der» leitet den Relativsatz ein und bezieht sich auf «die Frau».'),
 caseField('Fall von «der»','Dativ','Wem danke ich? Der Frau. Das Verb «danken» verlangt den Dativ. Das Bezugswort «die Frau» steht im Hauptsatz zwar im Nominativ, doch das legt den Fall im Relativsatz nicht fest.')]},
 {context:'Ich danke ihr. Ihr Bruder lächelt.',instruction:'Bestimme die Art von «ihr» in beiden Sätzen. Beachte, ob es allein steht oder eine Zugehörigkeit ausdrückt.',fields:[
 pronounField('«ihr» in «Ich danke ihr»','Personalpronomen','Wem danke ich? Das Personalpronomen «ihr» steht hier im Dativ und ersetzt zum Beispiel «der Freundin».'),
 pronounField('«Ihr» in «Ihr Bruder»','Possessivpronomen','Wessen Bruder lächelt? In «Ihr Bruder» zeigt «Ihr» eine familiäre Beziehung an. Wir ordnen diesen Begleiter als Possessivpronomen ein.')]},
 {context:'Ich wasche mich. Ich wasche mir die Hände.',instruction:'Beide genannten Wörter sind Reflexivpronomen. Bestimme ihren jeweiligen Fall.',fields:[
 caseField('Fall von «mich»','Akkusativ','Wen wasche ich? Mich. Das Reflexivpronomen ist hier das Akkusativobjekt.'),
 caseField('Fall von «mir»','Dativ','Wem wasche ich die Hände? Mir. Die Wortgruppe «die Hände» ist das Akkusativobjekt. Das Pronomen «mir» steht im Dativ.')]},
 {context:'Der Mann, der winkt, kommt näher.',instruction:'Unterscheide das erste «Der» vor «Mann» vom zweiten «der» vor «winkt».',fields:[
 selectField('Erstes «Der» vor «Mann»','Artikel',['Artikel','Relativpronomen','Demonstrativpronomen'],'Das erste «Der» begleitet direkt das Nomen «Mann»: bestimmter Artikel. Artikel werden hier als eigene Wortart behandelt.'),
 selectField('Zweites «der» vor «winkt»','Relativpronomen',['Artikel','Relativpronomen','Demonstrativpronomen'],'Das zweite «der» steht für den Mann und leitet einen Relativsatz ein. Es begleitet kein Nomen und ist ein Relativpronomen.')]}]}
];
verbSeries.push(...pronounSeries);

const review = (() => {
 const step=(context,instruction,...fields)=>({context,instruction,fields});
 const t=textField,p=pronounField,k=caseField,s=selectField;
 const round=(title,rule,...steps)=>({title,rule,steps});
 const word=(label,answer,why)=>t(label,answer,why);
 const tense=(label,answer,why)=>s(label,answer,tenseChoices,why);
 const mood=(label,answer,why)=>s(label,answer,moodChoices,why);
 const spelling=(label,a,b,why)=>s(label,a,[a,b].sort(),why);
 return [
 round('Wortarten & Grossschreibung','Prüfe, ob ein Adjektiv ein Nomen begleitet oder selbst wie ein Nomen verwendet wird.',
 step('Sie öffnet die schwere Tür vorsichtig.','Gib pro Wort einen Buchstaben ein. N = Nomen · V = Verb · A = Adjektiv · R = Artikel · P = Pronomen · T = Partikel',
 word('Sie','P','«Sie» steht für eine Person.'),
 word('öffnet','V','Du kannst das Verb konjugieren. Ich öffne, sie öffnet.'),
 word('die','R','«Die» ist der bestimmte Artikel zu «Tür».'),
 word('schwere','A','Das Adjektiv beschreibt die Tür und trägt die Endung -e.'),
 word('Tür','N','Man kann den Plural bilden. Eine Tür, zwei Türen.'),
 word('vorsichtig','A','«Vorsichtig» beschreibt hier das Öffnen. Die Probe «eine vorsichtige Bewegung» zeigt die Wortart Adjektiv.')),
 step('Heute passiert etwas ___. Danach hören wir eine ___ Geschichte.','Wähle die passende Schreibung.',
 spelling('etwas …','Seltsames','seltsames','Das Adjektiv steht für eine Sache. In «etwas Seltsames» ist es nominalisiert.'),
 spelling('eine … Geschichte','seltsame','Seltsame','Das Adjektiv begleitet «Geschichte» und bleibt klein.'))),
 round('Sieben Pronomenarten','Achte darauf, ob das Wort auf eine Person zurückverweist, eine Zugehörigkeit ausdrückt oder einen Nebensatz einleitet.',
 step('Wer hat sich meinen Stift ausgeliehen?','Bestimme die Pronomenarten.',
 p('Wer','Interrogativpronomen','«Wer» fragt nach einer Person.'),
 p('sich','Reflexivpronomen','Das Wort bezieht sich auf die Person zurück, die den Stift ausleiht.'),
 p('meinen','Possessivpronomen','Der Stift gehört mir. Wir zählen auch besitzanzeigende Begleiter zu den Possessivpronomen.')),
 step('Jemand hat ihn gefunden.','Bestimme beide Pronomen.',
 p('Jemand','Indefinitpronomen','Die Person bleibt unbestimmt.'),
 p('ihn','Personalpronomen','Das Pronomen «ihn» steht für «den Stift». Es ist die Akkusativform von «er».')),
 step('Von allen Stiften nehme ich diesen, der besonders fein schreibt.','Bestimme die Pronomenarten von «diesen» und «der».',
 p('diesen','Demonstrativpronomen','Mit «diesen» zeige ich auf einen ganz bestimmten Stift.'),
 p('der','Relativpronomen','Das Wort «der» leitet den Relativsatz ein und steht dort für den gewählten Stift.'))),
 round('Vier Fälle & Fehlersätze','Bestimme den Fall im jeweiligen Teilsatz. Die Satzposition allein verrät ihn nicht.',
 step('Dem Kind zeigt die Schwester des Nachbarn einen Trick.','Bestimme die Fälle der vier Wortgruppen.',
 k('Dem Kind','Dativ','Wem zeigt sie etwas? Dem Kind. Auch am Satzanfang bleibt es Dativ.'),
 k('die Schwester','Nominativ','Wer zeigt den Trick? Die ganze Wortgruppe «die Schwester des Nachbarn» ist das Subjekt. Ihr Kern «Schwester» steht im Nominativ.'),
 k('des Nachbarn','Genitiv','Wessen Schwester zeigt den Trick? Das Genitivattribut «des Nachbarn» gehört zum Nomen «Schwester».'),
 k('einen Trick','Akkusativ','Was zeigt sie? Einen Trick. Die Endung von «einen» zeigt den Akkusativ Singular an.')),
 step('Das sind die Kinder, dessen Hund wir suchen.','Ersetze nur das falsche Wort und bestimme seine korrekte Form.',
 t('Ersatz für «dessen»','deren','«Kinder» steht im Plural. Deshalb heisst es «die Kinder, deren Hund …».'),
 p('Pronomenart','Relativpronomen','Das Pronomen verweist auf das Bezugswort «Kinder» und leitet den Relativsatz ein.'),
 k('Fall des Pronomens','Genitiv','Wessen Hund? Der Hund der Kinder. Die ganze Gruppe «deren Hund» ist das Akkusativobjekt zu «suchen».')),
 step('Die Frau, die du hilfst, winkt.','Korrigiere nur das zweite «die».',
 t('Ersatzwort','der','Wem hilfst du? Der Frau. Das Verb «helfen» verlangt auch im Relativsatz den Dativ.'))),
 round('Deklination & Steigerung','Prüfe zuerst den Fall. Bei der Steigerung hilft es, die drei Formen als Reihe zu lernen.',
 step('Wir fahren mit ___ ___ Zug.','Setze «ein» und «schnell» in der richtigen Form ein.',
 t('ein','einem','«Mit» verlangt den Dativ. Es heisst «mit einem Zug».'),
 t('schnell','schnellen','Die Form «einem» trägt schon die Dativendung. Das Adjektiv endet auf -en.')),
 step('alt · dunkel','Bilde die Vergleichsformen. Schreibe den Superlativ mit «am».',
 t('alt · Komparativ','älter','Im Komparativ wird «a» zu «ä».'),
 t('alt · Superlativ','am ältesten','Zwischen «t» und «-sten» steht ein «e».'),
 t('dunkel · Komparativ','dunkler','Bei «dunkel» entfällt das «e» vor dem «l».'),
 t('dunkel · Superlativ','am dunkelsten','Im Superlativ bleibt das «e» von «dunkel» erhalten.')),
 step('Mit oder ohne Umlaut?','Wähle den Komparativ für den Satz «Das ist noch ___ als vorher.»',
 spelling('hart','härter','harter','Die Form «harter» passt zu «ein harter Stein». Die Steigerung lautet «härter».'),
 spelling('bunt','bunter','bünter','Der Stamm bleibt gleich. Bunt, bunter, am buntesten.'))),
 round('Verben & sechs Zeitformen','Betrachte die ganze Verbgruppe. Vergleiche «wird abholen» (Futur I Aktiv) mit «wird abgeholt» (Präsens Passiv).',
 verbProfile('Ihr wurdet am Bahnhof abgeholt. Bestimme «wurdet abgeholt».','2. Person','Plural','Präteritum','Passiv',['Mit «ihr» sprichst du andere direkt an. Das ist die zweite Person.','«Ihr» meint mehrere Angesprochene.','Die Form «wurdet» ist die Präteritumform von «werden».','Jemand holte euch ab. «Ihr» bezeichnet die Abgeholten.']),
 step('Die Reise beginnt.','Bestimme jeweils das Tempus.',
 tense('Wir sind eingestiegen.','Perfekt','Die Präsensform «sind» und das Partizip II «eingestiegen» bilden das Perfekt.'),
 tense('Wir hatten reserviert.','Plusquamperfekt','Das Hilfsverb «hatten» steht im Präteritum. Zusammen mit «reserviert» bildet es das Plusquamperfekt.'),
 tense('Der Zug fährt morgen.','Präsens','Das Zeitadverb «morgen» verweist auf die Zukunft. Die Verbform «fährt» steht im Präsens.')),
 step('Blick nach vorn','Unterscheide die beiden Zukunftsformen.',
 tense('Wir werden ankommen.','Futur I','Auf «werden» folgt der einfache Infinitiv «ankommen».'),
 tense('Bis dahin werden wir Bern erreicht haben.','Futur II','Die Verbgruppe «erreicht haben» ist der Infinitiv Perfekt. Mit «werden» ergibt sich Futur II.'))),
 round('Konjugation, Partizipien & Zeitfolge','Bei trennbaren Verben steht ge- oft zwischen Vorsilbe und Stamm. Achte bei der Zeitfolge darauf, was zuerst geschah.',
 step('An der Haltestelle','Ergänze jeweils nur die fehlende Verbform.',
 t('anhalten · du ___ den Bus an (Präsens)','hältst','Bei «du» wechselt «a» zu «ä». An den Stamm «hält-» tritt die Endung «-st».'),
 t('einsteigen · wir ___ ein (Präteritum)','stiegen','Der Stamm wechselt von steig- zu stieg-. Im Plural kommt -en hinzu.')),
 step('einsteigen','Bilde beide Partizipien.',
 t('Partizip Präsens (I)','einsteigend','An den Infinitiv «einsteigen» tritt ein «d».'),
 t('Partizip Perfekt (II)','eingestiegen','Die Vorsilbe «ein-» ist abtrennbar. Das ge- steht zwischen «ein» und «stiegen».')),
 step('Nachdem wir eingestiegen sind, fuhr der Bus los.','Ersetze «eingestiegen sind» durch das Plusquamperfekt. Schreibe nur die Verbgruppe in der Reihenfolge des Nebensatzes.',
 t('Korrigierte Verbgruppe','eingestiegen waren','Das Einsteigen war vor dem Losfahren abgeschlossen. Das Plusquamperfekt von «einsteigen» bildet man mit «sein». Im Nebensatz steht «waren» am Ende.'))),
 round('Aktiv, Passiv & Modus','Behalte beim Umformen die Zeit bei. Unterscheide anschliessend Bericht, Wunsch und Aufforderung.',
 step('Das Team hat den Film gedreht.','Bilde das Vorgangspassiv im Perfekt. Beginne mit «Der Film» und nenne das Team mit «von».',
 t('Ganzer Passivsatz','Der Film ist vom Team gedreht worden.','Das Perfekt im Passiv braucht «ist … gedreht worden».',['Der Film ist von dem Team gedreht worden.'])),
 step('Die Szene wurde von Lara gefilmt.','Schreibe den ganzen Aktivsatz im Präteritum. Beginne mit «Lara».',
 t('Ganzer Aktivsatz','Lara filmte die Szene.','Die Verbgruppe «wurde gefilmt» steht im Präteritum. Im Aktiv übernimmt «filmte» diese Zeit.')),
 step('Lara sagt, sie sei bereit. Wenn sie doch hier wäre! Komm bitte sofort!','Bestimme den Modus der drei Formen.',
 mood('sei','Konjunktiv I','Mit «sie sei» gibst du Laras Aussage indirekt wieder.'),
 mood('wäre','Konjunktiv II','Die Form «wäre» drückt hier einen unerfüllten Wunsch aus.'),
 mood('Komm','Imperativ','Die angesprochene Person wird direkt zum Kommen aufgefordert.')),
 step('Drehtag','Bilde jeweils die fehlende Form von «haben».',
 t('Indirekte Rede im Konjunktiv I · Lara sagt, sie ___ Zeit.','habe','Die 3. Person Singular im Konjunktiv I lautet «sie habe».'),
 t('Irrealer Wunsch im Konjunktiv II · Wenn ich doch Zeit ___!','hätte','Im Konjunktiv II erhält «hatte» einen Umlaut.')))
 ].map((r,i)=>({...r,id:'r'+(i+1),group:'review'}));
})();

function renderReview(){
 const done=review.filter(r=>seriesState.has(r.id));
 const next=review.find(r=>!seriesState.has(r.id));
 $('rounds').replaceChildren();
 review.forEach((r,i)=>{
  const score=seriesState.get(r.id);
  const button=el('button');
  button.dataset.round=r.id;
  button.append(el('span',String(i+1),'key'),el('span',r.title),el('small',score?'✓ '+score.correct+'/'+score.total:'→'));
  button.onclick=()=>startSeries(r.id);
  $('rounds').append(button);
 });
 $('rep-score').textContent=done.length+' von 7 Runden abgeschlossen'+(done.length?' · '+done.reduce((n,r)=>n+seriesState.get(r.id).correct,0)+' von '+done.reduce((n,r)=>n+seriesState.get(r.id).total,0)+' im ersten Versuch richtig':'');
 $('resume').hidden=!next;
 $('resume').textContent=done.length?'Repetition fortsetzen →':'Repetition starten →';
 $('resume').onclick=()=>startSeries(next.id);
}
const seriesState=new Map();
let activeSeries=null,seriesQueue=[],seriesIndex=0,seriesFields=[],seriesAnswers=[],seriesRetry=false;
const viewIds=['intro','exercise','extra','summary','series','series-result'];
function showSeriesView(id){viewIds.forEach(view=>$(view).hidden=view!==id);}
function el(tag,content,className){const element=document.createElement(tag);if(content!==undefined)element.textContent=content;if(className)element.className=className;return element;}
function renderLandscape(){renderReview();const grid=$('series-grid'),pronounGrid=$('pronoun-grid');grid.replaceChildren();pronounGrid.replaceChildren();verbSeries.forEach((series,i)=>{const card=el('article',undefined,'series-card');card.append(el('p',`${series.label||('Lernziel '+(i<3?'1':i===3?'2':i===4?'3':i===5?'4':i===6?'5':'6'))} · ${series.minutes} Min.`,'eyebrow'),el('h2',series.group==='pronouns'?series.title:`${i+1}. ${series.title}`),el('p',series.goal));const result=seriesState.get(series.id);card.append(el('p',result?`Bearbeitet: ${result.correct}/${result.total} Eingaben beim ersten Versuch${result.retry!==undefined?` · Wiederholung: ${result.retry}/${result.retryTotal}`:''}`:`${series.steps.length} kleine Aufgaben · noch offen`,'series-state'));const button=el('button',result?'Erneut üben →':'Serie starten →','primary');button.type='button';button.dataset.series=series.id;button.addEventListener('click',()=>startSeries(series.id));card.append(button);(series.group==='pronouns'?pronounGrid:grid).append(card);});$('landscape-status').textContent=`${verbSeries.filter(v=>seriesState.has(v.id)).length} von ${verbSeries.length} Serien bearbeitet · Ergebnisse bleiben bis zum Neuladen.`;}
function startSeries(id,retry=false){activeSeries=[...review,...verbSeries].find(s=>s.id===id);seriesRetry=retry;seriesIndex=0;const previous=seriesAnswers;seriesAnswers=[];seriesQueue=retry?activeSeries.steps.map((step,stepIndex)=>({...step,original:stepIndex,fields:step.fields.filter((field,fieldIndex)=>previous.some(a=>a.step===stepIndex&&a.field===fieldIndex&&!a.ok)).map(field=>({...field,original:step.fields.indexOf(field)}))})).filter(step=>step.fields.length):activeSeries.steps.map((step,i)=>({...step,original:i,fields:step.fields.map((f,j)=>({...f,original:j}))}));showSeriesView('series');renderSeriesStep();}
function renderSeriesStep(){const step=seriesQueue[seriesIndex];seriesFields=[];$('series-label').textContent=(activeSeries.group==='review'?'Repetition · Runde '+(review.indexOf(activeSeries)+1)+' · ':'')+activeSeries.title;$('series-title').textContent=seriesRetry?'Wende die Regel noch einmal an.':`Aufgabe ${seriesIndex+1}`;$('series-context').textContent=step.context;$('series-instruction').textContent=step.instruction;$('series-position').textContent=`${seriesIndex+1} von ${seriesQueue.length}`;$('series-mode').textContent=seriesRetry?'Fehler gezielt wiederholen':'Erster Versuch';$('series-progress').max=seriesQueue.length;$('series-progress').value=seriesIndex;$('series-notice').textContent='';$('series-next').hidden=true;$('series-check').hidden=false;$('series-fields').replaceChildren();step.fields.forEach(field=>{const row=el('div',undefined,'series-entry'),id=`series-input-${seriesFields.length}`,label=el('label',field.label);label.htmlFor=id;const input=document.createElement(field.choices?'select':'input');input.id=id;if(field.choices){input.append(new Option('Bitte auswählen …',''));field.choices.forEach(value=>input.append(new Option(value,value)));}else{input.autocapitalize='none';input.autocomplete='off';input.spellcheck=false;}const feedback=el('p',undefined,'field-feedback');feedback.id=id+'-feedback';feedback.setAttribute('role','status');input.setAttribute('aria-describedby',feedback.id);row.append(label,input,feedback);$('series-fields').append(row);const state={...field,input,feedback,done:false};seriesFields.push(state);input.addEventListener('change',()=>checkSeriesField(state));input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!field.choices){event.preventDefault();checkSeriesField(state);if(state.done){const next=seriesFields.find(f=>!f.done);if(next)next.input.focus();else $('series-next').focus();}}});});$('series-title').focus();}
function checkSeriesField(field){if(field.done||!field.input.value.trim())return;field.done=true;const {ok,message}=evaluateAnswer(field);field.input.disabled=true;field.feedback.textContent=message;field.feedback.className='field-feedback '+(ok?'good':'bad');seriesAnswers.push({step:seriesQueue[seriesIndex].original,field:field.original,ok,label:field.label,why:field.why,answer:field.answer});if(seriesFields.every(f=>f.done)){$('series-next').hidden=false;$('series-next').textContent=seriesIndex===seriesQueue.length-1?'Serie abschliessen →':'Weiter →';$('series-check').hidden=true;$('series-notice').textContent='Alle Eingaben geprüft. Lies die Erklärungen, bevor du weitergehst.';}}
function finishSeries(){const correct=seriesAnswers.filter(a=>a.ok).length,total=seriesAnswers.length;if(!seriesRetry)seriesState.set(activeSeries.id,{correct,total});else{const state=seriesState.get(activeSeries.id);state.retry=correct;state.retryTotal=total;}renderLandscape();showSeriesView('series-result');const host=$('series-result');host.replaceChildren();const heading=el('h1',seriesRetry?'Gezielt wiederholt.':'Serie geschafft.');heading.id='series-result-title';heading.tabIndex=-1;host.append(el('p',activeSeries.title,'eyebrow'),heading,el('p',`${correct} / ${total}`,'result'),el('p',seriesRetry?'Eingaben in der Wiederholung richtig. Dein Ergebnis im ersten Versuch bleibt in der Übersicht erhalten.':'Eingaben beim ersten Versuch richtig. Die Übersicht zeigt dir, welche Serien du bearbeitet hast.'));const card=el('div',undefined,'card');card.append(el('h2','Die Regel zum Mitnehmen'),el('p',activeSeries.rule));const wrong=seriesAnswers.filter(a=>!a.ok);if(wrong.length){const list=el('ul',undefined,'recap');const seen=new Set();wrong.forEach(a=>{if(!seen.has(a.why)){seen.add(a.why);list.append(el('li',a.why));}});card.append(list);}host.append(card);const actions=el('div',undefined,'result-actions');if(wrong.length&&!seriesRetry){const retry=el('button','Nur Fehler wiederholen →','primary');retry.type='button';retry.addEventListener('click',()=>startSeries(activeSeries.id,true));actions.append(retry);}const home=el('button','Zur Lernlandschaft','textbutton');home.addEventListener('click',seriesHome);const again=el('button','Ganze Serie neu starten','textbutton');again.addEventListener('click',()=>startSeries(activeSeries.id));if(activeSeries.group==='review'){
 const pending=review.find(r=>!seriesState.has(r.id));
 if(pending){
  const next=el('button','Weiter zu Runde '+(review.indexOf(pending)+1)+' →','primary');
  next.onclick=()=>startSeries(pending.id);
  actions.append(next);
 }else host.append(el('p','Alle sieben Runden abgeschlossen. '+$('rep-score').textContent.split(' · ')[1]+'.','rule'));
 home.textContent='Zur Repetition';
}
actions.append(home,again);host.append(actions,el('p','Für morgen: Erkläre die Regel aus dem Kopf und bilde einen eigenen Beispielsatz.','muted extra-link'));heading.focus();}
function seriesHome(){showSeriesView('intro');renderLandscape();if(activeSeries?.group==='review'){activeSeries=null;$('rep-title').focus();return;}$('landscape-status').tabIndex=-1;$('landscape-status').focus();}
$('series-home').addEventListener('click',seriesHome);
$('series-form').addEventListener('submit',event=>{event.preventDefault();seriesFields.forEach(checkSeriesField);const missing=seriesFields.find(f=>!f.done);if(missing){$('series-notice').textContent='Bitte fülle auch die übrigen Felder aus.';missing.input.focus();}else $('series-next').focus();});
$('series-next').addEventListener('click',()=>{seriesIndex++;if(seriesIndex<seriesQueue.length)renderSeriesStep();else finishSeries();});
// Auch die bestehenden Übungen führen zurück in dieselbe Lernlandschaft.
for(const sectionId of ['exercise','summary']){const button=el('button','← Zur Lernlandschaft','textbutton extra-link');button.type='button';button.addEventListener('click',seriesHome);if(sectionId==='exercise')$(sectionId).append(button);}
const summaryObserver=new MutationObserver(()=>{if(!$('summary').hidden&&!$('summary').querySelector('[data-landscape-home]')){const button=el('button','Zur Lernlandschaft','textbutton extra-link');button.dataset.landscapeHome='true';button.addEventListener('click',seriesHome);$('summary').append(button);}});
summaryObserver.observe($('summary'),{childList:true});
renderLandscape();

(() => {
 const pair=(sentence,word,type,reason,kasus,probe)=>({
  sentence, fields:[pronounField('Pronomenart von «'+word+'»',type,reason),caseField('Fall von «'+word+'»',kasus,probe)]
 });
 const t=textField,s=selectField;
 const pages=[
 ['Pronomen im Satz',
 pair('Wem vertraut Nora?','Wem','Interrogativpronomen','Mit «Wem» wird nach einer Person gefragt. Deshalb ist es ein Interrogativpronomen.','Dativ','Das Verb «vertrauen» verlangt den Dativ. Die Probe lautet «Nora vertraut ihrem Bruder.»'),
 pair('Nora packt die Tasche. Den Schlüssel behält sie.','sie','Personalpronomen','Das Pronomen «sie» steht für Nora.','Nominativ','Wer behält den Schlüssel? Sie. Das Subjekt steht hier hinter dem Verb.'),
 pair('Nora legt sich den Schal um.','sich','Reflexivpronomen','Das Pronomen verweist auf das Subjekt Nora zurück.','Dativ','Wechsle in die erste Person. In «Ich lege mir den Schal um» steht «mir» im Dativ. Die Wortgruppe «den Schal» ist das Akkusativobjekt.')],
 ['Bezug und Besitz',
 pair('Der Schüler, dessen Tasche fehlt, wartet.','dessen','Relativpronomen','Das Pronomen «dessen» leitet den Relativsatz ein und bezieht sich auf den Schüler.','Genitiv','Wessen Tasche fehlt? Die des Schülers. Das Pronomen «dessen» steht im Genitiv. Die ganze Wortgruppe «dessen Tasche» ist das Subjekt des Relativsatzes.'),
 pair('Zwei Schirme stehen zur Wahl. Ich nehme diesen.','diesen','Demonstrativpronomen','Mit «diesen» zeigt die sprechende Person auf einen bestimmten Schirm.','Akkusativ','Wen oder was nehme ich? Diesen Schirm. Als Subjekt im Nominativ hiesse es «Dieser gefällt mir.»'),
 pair('Dein Rucksack ist rot. Meiner ist blau.','Meiner','Possessivpronomen','Das Wort «Meiner» steht für «mein Rucksack» und drückt Besitz aus.','Nominativ','Wer oder was ist blau? Mein Rucksack. Die Endung -er allein ist kein Beweis für den Genitiv.')],
 ['Fälle im Kontext',
 pair('Die Lehrerin hat niemanden übersehen.','niemanden','Indefinitpronomen','Das Indefinitpronomen «niemand» bedeutet «keine einzige Person». Hier steht es in der Form «niemanden».','Akkusativ','Wen hat die Lehrerin übersehen? Niemanden. Das Verb «übersehen» verlangt hier ein Akkusativobjekt.'),
 {sentence:'Trotz des Regens folgt der Hund dem Kind.',fields:[
 caseField('Fall von «des Regens»','Genitiv','Der Artikel «des» und die Endung «-s» in «Regens» zeigen hier den Genitiv an.'),
 caseField('Fall von «dem Kind»','Dativ','Wem folgt der Hund? Dem Kind. Das Verb «folgen» verlangt den Dativ.')]}],
 ['Verb im Text',verbProfile('Die Gäste kamen früh. Schon am Eingang wurden sie begrüsst.','3. Person','Plural','Präteritum','Passiv',['Das Subjekt «sie» steht für die Gäste. Über sie wird in der dritten Person gesprochen.','Die Gäste sind mehrere Personen. Dazu passt die Pluralform «wurden».','Das Hilfsverb «wurden» steht im Präteritum.','Im Aktiv könnte der Satz «Das Team begrüsste die Gäste» lauten. Im Passiv ist «sie» das Subjekt. Die Gäste werden begrüsst.'])],
 ['Zeitfolge und Verbformen',
 {sentence:'Nachdem wir den Weg gefunden haben, liefen wir weiter.',instruction:'Überarbeite die Zeitfolge für eine Erzählung im Präteritum. Ersetze «gefunden haben» durch das Plusquamperfekt und gib nur die beiden Ersatzwörter ein.',fields:[t('Verbgruppe','gefunden hatten','Zuerst fanden wir den Weg, dann liefen wir weiter. Das Plusquamperfekt zeigt die Vorzeitigkeit. Im Nebensatz steht «hatten» hinter «gefunden».')]},
 {sentence:'Bilde die beiden Partizipien von «mitbringen» ohne Adjektivendung.',fields:[t('Partizip Präsens (I)','mitbringend','Hänge an den Infinitiv «mitbringen» ein «d» an.'),t('Partizip Perfekt (II)','mitgebracht','Das Partizip II von «bringen» lautet «gebracht». Beim trennbaren Verb «mitbringen» steht «ge-» zwischen «mit» und «bracht».')]},
 {sentence:'Ergänze jeweils die fehlende Form von «geben».',fields:[t('Präsens · Du ___ mir das Heft.','gibst','Im Präsens wechselt bei «du» das «e» zu «i». Mit der Endung -st ergibt das «gibst».'),t('Imperativ Singular · ___ mir bitte das Heft!','Gib','Beim Imperativ Singular wechselt «e» zu «i». Der Satz beginnt mit «Gib», also mit einem grossen G.')]}],
 ['Aktiv und Passiv',
 {sentence:'Die Klasse hat den Saal geschmückt.',instruction:'Schreibe den ganzen Satz im Vorgangspassiv. Behalte die Zeit bei, beginne mit «Der Saal» und setze «von der Klasse» direkt hinter das Hilfsverb.',fields:[t('Passivsatz','Der Saal ist von der Klasse geschmückt worden.','Aus «hat geschmückt» wird im Perfekt des Vorgangspassivs «ist geschmückt worden». Der Saal wird zum Subjekt.')]},
 {sentence:'Die Tür wurde von Ben geöffnet.',instruction:'Schreibe den ganzen Satz im Aktiv. Behalte die Zeit bei und beginne mit «Ben».',fields:[t('Aktivsatz','Ben öffnete die Tür.','Ben ist der Handelnde. Das Präteritum von «öffnen» lautet in der dritten Person Singular «öffnete».')]}],
 ['Konjunktiv I und II',
 {sentence:'«Ich bin müde», sagt Amir.',instruction:'Gib die Aussage in indirekter Rede im Konjunktiv I wieder. Ergänze nur die Lücke.',fields:[t('Amir sagt, er ___ müde.','sei','In der indirekten Rede wird aus «ich bin» hier «er sei».')]},
 {sentence:'Du stellst dir etwas vor, das gerade unmöglich ist.',instruction:'Setze «können» im Konjunktiv II ein. Verwende die einfache Form.',fields:[t('Wenn ich doch fliegen ___!','könnte','Das Präteritum im Indikativ lautet «konnte». Für den unerfüllten Wunsch in der Gegenwart brauchst du den Konjunktiv II «könnte».')]}],
 ['Wortarten und Adjektive',
 {sentence:'Der Bach fliesst ruhig.',fields:[s('Wortart von «ruhig»','Adjektiv',['Partikel','Adjektiv','Verb'],'In «ein ruhiger Bach» kann «ruhig» eine Endung tragen. Es ist ein Adjektiv. In «fliesst ruhig» wird es adverbial gebraucht.')]},
 {sentence:'Wir entdecken etwas ___.',fields:[s('Passende Schreibung','Spannendes',['spannendes','Spannendes'],'Nach «etwas» steht das Adjektiv hier für eine Sache. Als nominalisiertes Adjektiv wird «Spannendes» grossgeschrieben.')]},
 {sentence:'Ergänze die passende Form von «kalt».',fields:[t('Deklination · mit einem ___ Getränk','kalten','Nach «einem» im Dativ erhält das Adjektiv die Endung -en.'),t('Komparativ','kälter','Das «a» wird zum «ä». Für den Komparativ kommt -er hinzu.'),t('Superlativ mit «am»','am kältesten','Der Umlaut bleibt. Nach dem «t» steht ein «e» vor -sten.')]}]
 ];
 const advanced=[
 ['Pronomen im Vergleich',
 pair('Mila betrachtet sich im Spiegel.','sich','Reflexivpronomen','Das Pronomen verweist auf das Subjekt Mila zurück.','Akkusativ','Wen betrachtet Mila? In der ersten Person heisst es «Ich betrachte mich.» Die Form «mich» zeigt den Akkusativ.'),
 pair('Mila bindet sich die Schuhe.','sich','Reflexivpronomen','Das Pronomen «sich» verweist auf das Subjekt Mila zurück. Sie bindet die Schuhe für sich selbst.','Dativ','Wem bindet Mila die Schuhe? In «Ich binde mir die Schuhe» erkennt man den Dativ an «mir». Die Wortgruppe «die Schuhe» ist das Akkusativobjekt.'),
 pair('Lea bedankt sich für die Skizze, die du ihr geschickt hast.','ihr','Personalpronomen','Das Personalpronomen «ihr» steht für Lea. Vergleiche «ihr Bild». Dort begleitet «ihr» das Nomen und zeigt eine Zugehörigkeit an.','Dativ','Wem hast du die Skizze geschickt? Das Pronomen «ihr» bezeichnet die Empfängerin und steht im Dativ. Das Relativpronomen «die» ist das Akkusativobjekt.')],
 ['Relativsatz, indirekte Frage und Hauptsatz',
 pair('Die Forscherinnen, deren Bericht wir lesen, sind heute zu Gast.','deren','Relativpronomen','Das Wort «deren» leitet den Relativsatz ein und verweist auf die Forscherinnen.','Genitiv','Wessen Bericht lesen wir? Den Bericht der Forscherinnen. Die ganze Gruppe «deren Bericht» steht im Akkusativ, das Pronomen selbst im Genitiv.'),
 pair('Niemand weiss, wen die Jury ausgewählt hat.','wen','Interrogativpronomen','Der Nebensatz enthält eine indirekte Frage. Als direkte Frage lautet sie «Wen hat die Jury ausgewählt?»','Akkusativ','Die Jury wählt jemanden aus. Der Ersatz durch «den Sieger» zeigt den Akkusativ.'),
 pair('Von den Gästen hat keiner den letzten Zug verpasst.','keiner','Indefinitpronomen','Das Indefinitpronomen «keiner» steht hier für «kein einziger Gast». Es bezieht sich auf die ganze Gruppe, ohne einen bestimmten Gast zu nennen.','Nominativ','Wer hat den Zug verpasst? Keiner. Die Präposition «von» verlangt für «den Gästen» den Dativ. Das Subjekt des Satzes ist «keiner».')],
 ['Fälle und Bezugswörter',
 {sentence:'Auf dem Tisch liegt ein Plan. Luis legt den Schlüssel auf den Stuhl neben dem Tisch.',instruction:'Bestimme den Fall der beiden angegebenen Wortgruppen nach «auf».',fields:[
 caseField('dem Tisch','Dativ','Wo liegt der Plan? Die Ortsangabe mit «auf» steht hier im Dativ.'),
 caseField('den Stuhl','Akkusativ','Wohin legt Luis den Schlüssel? Hier bezeichnet «auf» das Ziel. Deshalb steht «den Stuhl» im Akkusativ.')]},
 {sentence:'Die Fotografin, ___ wir die Bilder verdanken, kennt die Kinder, ___ Porträts im Museum hängen.',instruction:'Setze pro Lücke ein passendes Relativpronomen ein. Verwende jeweils eine Form des Relativpronomens «der, die, das».',fields:[
 t('Erste Lücke','der','Wem verdanken wir die Bilder? Der Fotografin. Das Relativpronomen steht im Dativ Singular.'),
 t('Zweite Lücke','deren','Wessen Porträts hängen im Museum? Die Porträts der Kinder. Das Bezugswort «Kinder» steht im Plural. Deshalb lautet das Relativpronomen im Genitiv «deren».')]}],
 ['Mehrteilige Verbform',verbProfile('Als der Vorhang aufging, waren die Plätze bereits vergeben worden.','3. Person','Plural','Plusquamperfekt','Passiv',['Über die Plätze wird in der dritten Person gesprochen.','Das Subjekt «die Plätze» steht im Plural. Der Vorhang gehört zum Nebensatz.','Die Plätze waren schon vergeben, als der Vorhang aufging. Das Hilfsverb «waren» bildet mit «vergeben worden» das Plusquamperfekt im Passiv.','Jemand hatte die Plätze vergeben. Das Wort «worden» kennzeichnet hier das Vorgangspassiv.'])],
 ['Zeitfolge und unregelmässige Verben',
 {sentence:'Nachdem der Zug ___, bemerkte ich meinen Irrtum.',instruction:'Setze «abfahren» im Plusquamperfekt ein. Schreibe nur die Verbgruppe in der Reihenfolge des Nebensatzes.',fields:[t('Verbgruppe','abgefahren war','Der Zug fuhr zuerst ab. Das Verb «abfahren» bildet hier das Plusquamperfekt mit «sein». Im Nebensatz steht «war» am Ende.')]},
 {sentence:'Bilde die ungebeugten Partizipien von «versprechen».',fields:[t('Partizip Präsens (I)','versprechend','An den Infinitiv «versprechen» tritt ein «d».'),t('Partizip Perfekt (II)','versprochen','Die untrennbare Vorsilbe «ver-» schliesst ein zusätzliches «ge-» aus. Der Stammvokal wechselt zu «o».')]},
 {sentence:'Ergänze die fehlende Form von «sprechen».',fields:[t('Präteritum · Ihr ___ mit der Jury.','spracht','Der Präteritumstamm «sprach-» erhält bei «ihr» die Endung «-t». Im Präsens hiesse es «ihr sprecht».'),t('Imperativ Singular · ___ bitte leiser!','Sprich','Beim Imperativ Singular wechselt der Stammvokal von «e» zu «i». Am Satzanfang schreibst du «Sprich» gross.')]}],
 ['Aktiv und Passiv in zwei Zeiten',
 {sentence:'Die Ärztin hatte den Patienten untersucht.',instruction:'Schreibe den ganzen Satz im Vorgangspassiv und behalte die Zeitform bei. Beginne mit «Der Patient» und setze «von der Ärztin» direkt hinter das Hilfsverb.',fields:[t('Passivsatz','Der Patient war von der Ärztin untersucht worden.','Das Plusquamperfekt bleibt erhalten. Aus «hatte untersucht» wird «war untersucht worden». Der Nominativ Singular lautet «der Patient».')]},
 {sentence:'Die Entwürfe werden von der Jury geprüft werden.',instruction:'Schreibe den ganzen Satz im Aktiv und behalte die Zeitform bei. Beginne mit «Die Jury».',fields:[t('Aktivsatz','Die Jury wird die Entwürfe prüfen.','Das erste «werden» zeigt das Futur I an. Aus dem passiven Infinitiv «geprüft werden» wird «prüfen». Zum neuen Subjekt «die Jury» im Singular passt «wird».')]}],
 ['Bericht und unerfüllter Wunsch',
 {sentence:'«Ich habe den Fehler bemerkt», erklärt Ada. → Ada erklärt, sie ___ den Fehler ___.',instruction:'Verwende den Konjunktiv I der Vergangenheit. Schreibe nur die beiden fehlenden Wörter mit einem Leerzeichen.',fields:[t('Indirekte Rede','habe bemerkt','Die dritte Person Singular von «haben» lautet im Konjunktiv I «habe». Das Partizip «bemerkt» bleibt erhalten.')]},
 {sentence:'Gestern verpasste ich den Zug. Wenn ich doch früher ___!',instruction:'Ergänze «aufstehen» im Konjunktiv II der Vergangenheit. Schreibe nur die Verbgruppe in Satzreihenfolge.',fields:[t('Unerfüllter Wunsch','aufgestanden wäre','Das Perfekt lautet «ich bin aufgestanden». Für den unerfüllten Wunsch brauchst du «wäre». Im Nebensatz steht es am Schluss.')]}],
 ['Wortarten und Adjektivformen',
 {sentence:'Der Motor lief erstaunlich leise.',fields:[s('Wortart von «leise»','Adjektiv',['Verb','Adjektiv','Partikel'],'Die Steigerung «leise – leiser – am leisesten» und die Probe «ein leiser Motor» zeigen die Wortart Adjektiv. Im Satz beschreibt «leise», wie der Motor lief.')]},
 {sentence:'Beim ___ des Textes entdeckte sie einen Fehler.',fields:[s('Passende Schreibung','Lesen',['lesen','Lesen'],'In «beim» stecken «bei» und der Artikel «dem». Der Infinitiv «lesen» wird hier als Nomen gebraucht. Deshalb heisst es «beim Lesen».')]},
 {sentence:'Bilde die verlangten Formen von «gross».',fields:[t('Deklination · trotz eines ___ Hindernisses','grossen','Nach «eines» erhält das Adjektiv im Genitiv Singular die Endung «-en».'),t('Komparativ','grösser','Bei der Steigerung wird «o» zu «ö».'),t('Superlativ mit «am»','am grössten','Der Umlaut bleibt erhalten. In «am grössten» folgt auf das doppelte «s» direkt das «t».')]}]
 ];
 const challenge=[
 ['Pronomen im Zusammenhang',
 pair('Lea hat einen Fehler entdeckt. Der Redaktion hat sie ihn schon gestern gemeldet.','sie','Personalpronomen','Das Personalpronomen «sie» steht für Lea. Das andere Pronomen «ihn» ersetzt «den Fehler».','Nominativ','Wer hat den Fehler gemeldet? Lea. Das Pronomen «sie» ist das Subjekt, auch wenn der Satz mit dem Dativobjekt «Der Redaktion» beginnt.'),
 pair('Nach der Sitzung fragte sich die Redaktorin, ob der Bericht stimmte.','sich','Reflexivpronomen','Die Redaktorin richtet die Frage an sich selbst. Das Pronomen verweist auf das Subjekt zurück.','Akkusativ','Wechsle in die erste Person. In «Ich fragte mich, ob der Bericht stimmte» zeigt «mich» den Akkusativ. Im Dativ hiesse es «mir».'),
 pair('Der Redaktorin war der Fehler aufgefallen, den sonst niemand bemerkt hatte.','niemand','Indefinitpronomen','Die Verbindung «sonst niemand» bedeutet «keine andere Person». Das verneinende Pronomen «niemand» gehört zu den Indefinitpronomen.','Nominativ','Wer hatte den Fehler sonst bemerkt? Niemand. Im Relativsatz ist «niemand» das Subjekt. Das Relativpronomen «den» steht für den Fehler und ist das Akkusativobjekt.')],
 ['Ähnliche Formen unterscheiden',
 pair('Die Autorin fragt, wessen Foto die Redaktion drucken darf.','wessen','Interrogativpronomen','Der Nebensatz enthält eine indirekte Frage. Direkt gefragt heisst es «Wessen Foto darf die Redaktion drucken?»','Genitiv','Mit «wessen» fragst du nach der Zugehörigkeit. Die Antwort könnte «das Foto der Autorin» lauten. Nur «wessen» steht im Genitiv. Die ganze Gruppe «wessen Foto» ist das Akkusativobjekt zu «drucken».'),
 pair('Die Autorin, deren Foto die Redaktion drucken darf, lebt in Bern.','deren','Relativpronomen','Der Nebensatz beschreibt die Autorin näher. Das Wort «deren» verweist auf dieses Bezugswort und leitet den Relativsatz ein.','Genitiv','Wessen Foto darf die Redaktion drucken? Das Foto der Autorin. Die Zugehörigkeit erklärt den Genitiv. Weil «Autorin» feminin ist und im Singular steht, lautet die Form «deren».'),
 pair('Mia hat auch einen Vorschlag gemacht. Mit deinem Vorschlag bin ich einverstanden, mit ihrem noch nicht.','ihrem','Possessivpronomen','Das Possessivpronomen «ihrem» steht hier für «ihrem Vorschlag». Es zeigt, dass dieser Vorschlag von Mia stammt.','Dativ','Die Präposition «mit» verlangt den Dativ. Ergänze das weggelassene Nomen zur Probe. In «mit ihrem Vorschlag» erkennst du den Dativ an der Endung «-em».')],
 ['Demonstrativ- und Relativpronomen',
 pair('Von den beiden Entwürfen bevorzugt die Jury diesen.','diesen','Demonstrativpronomen','Die Form «diesen» weist gezielt auf einen der beiden Entwürfe hin und ersetzt die Wortgruppe «diesen Entwurf».','Akkusativ','Wen oder was bevorzugt die Jury? Diesen Entwurf. Die Präposition «von» bestimmt nur den Fall von «den beiden Entwürfen».'),
 {sentence:'Wir danken dem Fotografen, ___ uns die Bilder, auf ___ die alte Brücke zu sehen ist, gezeigt hat.',instruction:'Setze in jede Lücke genau ein Relativpronomen aus der Reihe «der, die, das» ein. Bestimme den Fall jeweils im zugehörigen Relativsatz.',fields:[
 t('Erste Lücke','der','Blende den Einschub über die Brücke aus. Übrig bleibt «der uns die Bilder gezeigt hat». Wer hat sie gezeigt? Der Fotograf. Das Pronomen ist Subjekt und steht im Nominativ, obwohl «dem Fotografen» im Hauptsatz im Dativ steht.'),
 t('Zweite Lücke','denen','Wo ist die Brücke zu sehen? Auf den Bildern. Die Ortsangabe mit «auf» verlangt hier den Dativ. Zum Plural «Bilder» passt daher «auf denen».')]}],
 ['Verbgruppe im Text',verbProfile('Wenn die Ausstellung eröffnet wird, werdet ihr bereits über die Auswahl informiert worden sein.','2. Person','Plural','Futur II','Passiv',['Das Subjekt «ihr» bezeichnet die Angesprochenen. Dazu passt die zweite Person.','Mit «ihr» sind mehrere Personen gemeint. Die finite Form lautet «werdet».','Die Form «werdet» bildet zusammen mit «informiert worden sein» das Futur II. Die Benachrichtigung wird bei der Eröffnung bereits abgeschlossen sein.','Im Aktiv würde der Satz «Jemand wird euch informiert haben» lauten. Im Passiv wird aus «euch» das Subjekt «ihr». An «worden» erkennst du das Vorgangspassiv.'])],
 ['Zeitfolge und Verbformen',
 {sentence:'Nachdem die Jury den Vorschlag ___, begann die Suche nach einer Alternative.',instruction:'Setze «ablehnen» im Plusquamperfekt ein. Schreibe nur die fehlenden Wörter in der Reihenfolge des Nebensatzes.',fields:[t('Verbgruppe','abgelehnt hatte','Die Jury lehnte den Vorschlag ab, bevor die Suche begann. Das Plusquamperfekt zeigt diese Vorzeitigkeit. Im Nebensatz steht «hatte» nach dem Partizip II «abgelehnt».')]},
 {sentence:'Bilde beide Partizipien von «beschreiben» ohne Adjektivendung.',fields:[t('Partizip Präsens (I)','beschreibend','An den Infinitiv «beschreiben» tritt ein «d». Der Stammvokal bleibt erhalten.'),t('Partizip Perfekt (II)','beschrieben','Wie bei «schreiben – geschrieben» wechselt «ei» zu «ie». Wegen der untrennbaren Vorsilbe «be-» kommt kein «ge-» hinzu.')]},
 {sentence:'Ergänze jeweils die fehlende Form von «empfehlen».',fields:[t('Präteritum · Die Fachleute ___ eine Änderung.','empfahlen','Im Präteritum wechselt der Stammvokal zu «a». Zum Plural «die Fachleute» gehört die Endung «-en».'),t('Imperativ Singular · ___ mir bitte ein Buch!','Empfiehl','Der Vokalwechsel ist derselbe wie in «du empfiehlst». Im Imperativ Singular lautet die Form «empfiehl». Am Satzanfang schreibst du «Empfiehl» gross.')]}],
 ['Aktiv und Passiv mit Dativobjekt',
 {sentence:'Die Schule hat den Gästen die Räume gezeigt.',instruction:'Bilde das Vorgangspassiv im gleichen Tempus. Beginne mit «Die Räume». Setze «den Gästen» direkt nach dem konjugierten Hilfsverb. Lass die Schule als Handelnde weg.',fields:[t('Ganzer Passivsatz','Die Räume sind den Gästen gezeigt worden.','Das Akkusativobjekt «die Räume» wird zum Subjekt im Plural. Der Dativ «den Gästen» bleibt erhalten. Das Perfekt im Passiv lautet «sind … gezeigt worden».')]},
 {sentence:'Dem Kind war von der Lehrerin ein Buch empfohlen worden.',instruction:'Bilde den Aktivsatz im gleichen Tempus. Beginne mit «Die Lehrerin» und setze «dem Kind» vor «ein Buch».',fields:[t('Ganzer Aktivsatz','Die Lehrerin hatte dem Kind ein Buch empfohlen.','Die Lehrerin wird zum Subjekt. Aus «war empfohlen worden» wird im Aktiv «hatte empfohlen». Das Plusquamperfekt bleibt erhalten. Die Wortgruppe «dem Kind» bleibt Dativobjekt, «ein Buch» wird Akkusativobjekt.')]}],
 ['Indirekte Rede und irreale Vergangenheit',
 {sentence:'«Ich bin rechtzeitig angekommen», sagt Liv. → Liv sagt, sie ___ rechtzeitig ___.',instruction:'Bilde den Konjunktiv I der Vergangenheit. Gib nur die zwei fehlenden Wörter in Satzreihenfolge ein, getrennt durch ein Leerzeichen.',fields:[t('Indirekte Rede','sei angekommen','Das Perfekt von «ankommen» wird mit «sein» gebildet. In der dritten Person Singular lautet der Konjunktiv I von «sein» hier «sei». Der ganze Satz lautet «Liv sagt, sie sei rechtzeitig angekommen.»')]},
 {sentence:'Der Verlag lehnte das Buch ab. Wenn das Buch doch damals ___!',instruction:'Setze «veröffentlichen» ins Vorgangspassiv im Konjunktiv II der Vergangenheit. Schreibe nur die drei fehlenden Wörter in Satzreihenfolge.',fields:[t('Irrealer Wunsch','veröffentlicht worden wäre','Aus «Das Buch ist veröffentlicht worden» wird im Konjunktiv II der Vergangenheit «Das Buch wäre veröffentlicht worden». Im Wunschsatz mit «wenn» steht «wäre» am Ende.')]}],
 ['Wortarten, Schreibung und Steigerung',
 {sentence:'Obwohl es regnete, blieb die Tür offen.',fields:[s('Zu welcher Obergruppe gehört «Obwohl» im Wortartenmodell dieser Übungen?','Partikel',['Pronomen','Partikel','Adjektiv'],'Das Wort «obwohl» leitet einen Nebensatz ein. Es ist eine unterordnende Konjunktion. Im Modell dieser Übungen zählen Konjunktionen zu den Partikeln.')]},
 {sentence:'Wir rechnen mit nichts ___.',fields:[s('Passende Schreibung','Aussergewöhnlichem',['aussergewöhnlichem','Aussergewöhnlichem'],'In «nichts Aussergewöhnlichem» bezeichnet das Adjektiv selbst eine Sache. Es wird als Nomen gebraucht und grossgeschrieben. Die Endung «-em» zeigt den Dativ nach «mit».')]},
 {sentence:'Bilde die verlangten Formen von «hoch».',fields:[t('Deklination im Positiv · bei ___ Tempo (ohne Artikel)','hohem','Die Präposition «bei» verlangt den Dativ. Weil «Tempo» sächlich ist und kein Artikel davorsteht, trägt das Adjektiv die starke Endung «-em». Mit dem Stamm «hoh-» ergibt sich «bei hohem Tempo».'),t('Komparativ','höher','Das «o» wird zu «ö». Wie in «hohem» steht im Stamm nur «h» anstelle von «ch». Mit der Endung «-er» ergibt sich «höher».'),t('Superlativ mit «am»','am höchsten','Im Superlativ bleibt das «ch» erhalten. Mit Umlaut und der Endung «-sten» ergibt sich «am höchsten».')]}]
 ];
 mountExam(pages,'exam-start',1,'wurden begrüsst');
 mountExam(challenge,'exam-start-3',3,'werdet informiert worden sein');
 mountExam(advanced,'exam-start-2',2,'waren vergeben worden');
 function mountExam(pages,id,number,verbGroup){
 const host=$('exam'), start=$(id);
 const verb=pages[3][1];
 verb.instruction='Bestimme alle fünf Merkmale der Verbgruppe «'+verbGroup+'».';
 const mark=f=>{
  const value=answers.get(f)||'';
  const result=evaluateAnswer({...f,input:{value}});
  if(!value.trim())return {ok:false,message:'Offen · Lösung «'+f.answer+'» — '+f.why};
  return result;
 };

 let answers=new Map(),current=0,finished=false;
 const groups=pages.map(([, ...items])=>items.flatMap(x=>x.fields));
 const weight=i=>i<3?2:1;
 const possible=groups.map((g,i)=>g.length*weight(i));
 const sum=arr=>arr.reduce((a,b)=>a+b,0);
 const max=sum(possible);
 const count=groups.flat().length;
 function btn(label,fn,style='textbutton'){
  const b=el('button',label,style);b.type='button';b.onclick=fn;return b;
 }
 function home(){
  host.hidden=true;$('intro').hidden=false;
  start.textContent=finished?'Auswertung '+number+' öffnen →':'Prüfung '+number+' fortsetzen →';start.focus();
 }
 function open(){
  $('intro').hidden=true;host.hidden=false;
  if(finished)results();else show(current);
 }
 start.onclick=open;
 function head(title,kicker){
  host.replaceChildren();
  const h=el('h2',title);h.tabIndex=-1;
  host.append(el('p',kicker.replace('Probeprüfung','Probeprüfung '+number),'eyebrow'),h);
  window.scrollTo(0,0);h.focus({preventScroll:true});
 }
 function filled(g){return g.filter(f=>answers.get(f)?.trim()).length}
 function show(i){
  current=i;
  if(i===pages.length)return confirmPage();
  const [title,...items]=pages[i];
  head(title,'Probeprüfung · Teil '+(i+1)+' von '+pages.length+' · '+possible[i]+' Punkte');
  const status=el('p','','muted');
  function update(){status.textContent=filled(groups.flat())+' von '+count+' Antworten eingetragen · Auswertung nach Abgabe'}
  update();host.append(status);
  let n=0;
  for(const item of items){
   const card=el('div',undefined,'card');
   card.append(el('p',item.sentence||item.context,'exam-sentence'));
   if(item.instruction)card.append(el('p',item.instruction));
   for(const f of item.fields){
    const row=el('div',undefined,'entry'),label=el('label',f.label);
    const input=el(f.choices?'select':'input');
    input.id='exam-'+i+'-'+n++;label.htmlFor=input.id;
    if(f.choices)input.append(new Option('Bitte auswählen …',''),...f.choices.map(x=>new Option(x,x)));
    else{input.autocomplete='off';input.spellcheck=false;input.autocapitalize='none';input.setAttribute('autocorrect','off')}
    input.value=answers.get(f)||'';
    input.oninput=input.onchange=()=>{answers.set(f,input.value);update()};
    row.append(label,input);card.append(row);
   }
   host.append(card);
  }
  const nav=el('div',undefined,'actions');
  nav.append(btn(i?'← Zurück':'Pausieren',i?()=>show(i-1):home),btn(i===pages.length-1?'Zur Abgabeübersicht →':'Weiter →',()=>show(i+1),'primary'));
  if(i!==pages.length-1)nav.append(btn('Übersicht',confirmPage));
  if(i)nav.append(btn('Pausieren',home));
  host.append(nav);
 }
 function confirmPage(){
  current=pages.length;
  head('Antworten überprüfen','Probeprüfung · Vor der Abgabe');
  const missing=count-filled(groups.flat());
  host.append(el('p',missing?(missing===1?'Ein Feld ist noch leer.':missing+' von '+count+' Feldern sind noch leer.')+' Leere Felder ergeben null Punkte.':'Alle Felder sind ausgefüllt.'));
  groups.forEach((g,i)=>host.append(btn((i+1)+'. '+pages[i][0]+' · '+filled(g)+'/'+g.length+' ausgefüllt',()=>show(i),'textbutton exam-row')));
  host.append(el('p','Du kannst jeden Teil noch ändern. Mit der Abgabe schliesst du diesen Versuch ab.'),
   btn('Jetzt abgeben und auswerten',()=>{finished=true;results()},'primary'),btn('Pausieren',home));
 }
 function results(){
  head('Deine Auswertung','Probeprüfung · Abgegeben');
  const scores=groups.map((g,i)=>g.filter(f=>mark(f).ok).length*weight(i));
  host.append(el('p',sum(scores)+' / '+max+' Punkte','result'),el('p','Pronomen und Fälle · '+sum(scores.slice(0,3))+'/'+sum(possible.slice(0,3))+' Punkte'),el('p','Weitere Themen · '+sum(scores.slice(3))+'/'+sum(possible.slice(3))+' Punkte'),btn('Zur Lernlandschaft',home));
  pages.forEach(([title,...items],i)=>{
   const section=el('details',undefined,'card');
   section.open=scores[i]<possible[i];
   section.append(el('summary',title+' · '+scores[i]+'/'+possible[i]+' Punkte'));
   for(const item of items){
    section.append(el('p',item.sentence||item.context,'exam-sentence'));
    if(item.instruction)section.append(el('p',item.instruction));
    for(const f of item.fields){
     const value=answers.get(f)||'';
     const {ok,message}=mark(f);
     const feedback=el('div',undefined,ok?'feedback':'feedback error');
     feedback.append(el('strong',f.label),el('p','Deine Antwort · '+(value.trim()||'Keine Angabe')),el('p',message),el('small',(ok?weight(i):0)+' / '+weight(i)+(weight(i)===1?' Punkt':' Punkte')));
     section.append(feedback);
    }
   }
   host.append(section);
  });
  host.append(btn('Neuen Versuch starten',()=>{answers.clear();finished=false;show(0)},'primary'),btn('Zur Lernlandschaft',home));
 }
 }
})();
