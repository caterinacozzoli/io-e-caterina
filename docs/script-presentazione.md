# Io e Caterina · Script

Presentazione: https://caterinacozzoli.github.io/io-e-caterina/
Tutorial: https://caterinacozzoli.github.io/io-e-caterina/tutorial/

**Circa 20 minuti più 10 di demo.** Un'oratrice.

## Come si usa questo script

Per ogni slide ci sono due parti:

- **Cosa dici**: il testo da dire, da leggere una volta e poi raccontare a parole tue.
- **Per capire tu**: le spiegazioni che servono a te, per reggere le domande. Non vanno dette tutte.

Tasti: frecce per avanzare, F per lo schermo intero, Esc chiude un approfondimento. Le lampadine aprono gli approfondimenti; i riquadri «Rischio» si aprono passandoci sopra col mouse. Aprili quando arrivi al punto, così la slide resta pulita mentre parli.

## Tempi

| Slide | Blocco | Minuti |
|---|---|---|
| 1–2 | Apertura e ricerca | 4 |
| 3 | Gli strumenti | 3 |
| 4–10 | L'iter, fase per fase | 10 |
| 11 | I limiti | 2 |
| 12 | Demo | 10 |
| 13 | Fonti e domande | 1 |

---

## Slide 1 · Io e Caterina

**Cosa dici**
Ciao a tutti. Il titolo è un omaggio a un film di Alberto Sordi del 1980: lui compra una robot domestica, Caterina, che impara a imitare una persona fin troppo bene. Oggi parliamo di robot che imitano i nostri clienti. Vi racconto un iter per testare il copy di un sito telco con clienti sintetici: come si costruiscono, con quali strumenti, quanto tempo serve e, soprattutto, dove sbagliano. Alla fine lo proviamo insieme.

**Per capire tu**
- **Persona sintetica** (o utente sintetico): un modello linguistico, cioè Claude, a cui dai le informazioni su un tipo di cliente e chiedi di rispondere come risponderebbe lui.
- **Copy**: i testi del sito, cioè titoli, prezzi, note, pulsanti.
- Il punto di tutta la presentazione è che le personas servono a trovare ipotesi su cosa non funziona nel testo, prima di spendere tempo con persone vere. Non sostituiscono il test con utenti.

## Slide 2 · Ex Machina

**Cosa dici**
Ex Machina è il film sul test di Turing: capire se una macchina passa per umana. La ricerca su questo tema è molta: ho scelto tre studi che cambiano il modo di costruire le personas.
Primo, Park e colleghi a Stanford: una persona descritta a parole funziona quanto una costruita solo su età e genere. Funziona meglio se le dai le parole vere delle persone, interviste e survey.
Secondo, Wang e colleghi: se definisci le personas per età o genere, il modello le descrive con gli stereotipi di chi sta fuori dal gruppo. Meglio definirle per comportamento.
Terzo, PersonaCite: la persona risponde solo citando commenti reali, e se non ha prove lo dice.
Il punto fermo lo dà Nielsen Norman Group: servono per preparare la ricerca, non per decidere.
*(Apri il riquadro Rischio.)* E il primo rischio: i modelli tendono a dare ragione. Per questo non chiederemo mai «ti piace?».

**Per capire tu**
- **Park et al.**: hanno intervistato 1.052 americani per due ore. Hanno costruito per ognuno una simulazione e misurato quante risposte coincidevano con la persona vera. Solo dati demografici: 60%. Descrizione scritta: 60%. Intervista e survey: 73%. La persona stessa, rifacendo il questionario due settimane dopo: 80%. Quindi 73% è vicino al massimo possibile.
- **Wang et al.**: 3.200 persone in 16 gruppi, 4 modelli. Due problemi: il modello descrive un gruppo come lo vedono gli altri (*misportrayal*) e rende le risposte tutte simili (*flattening*). Il paper è su Nature Machine Intelligence.
- **PersonaCite**: prototipo di Adobe, presentato a CHI 2026, la conferenza principale di interazione uomo-macchina. Provato da 14 professionisti, ma senza misurare quanto sia corretto.
- **Compiacenza** (*sycophancy*): la tendenza dei modelli a dare ragione a chi chiede. NN/g ha visto utenti sintetici dire di aver finito corsi online che le persone vere abbandonavano.
- Se ti chiedono «ma allora funziona o no?»: funziona per trovare problemi probabili e per preparare le domande. Non funziona per prevedere cosa farà davvero il cliente, soprattutto su prezzi e acquisti.

## Slide 3 · Lei, lui, l'orchestratore

**Cosa dici**
In Her, Samantha parla con migliaia di persone contemporaneamente. Noi vogliamo qualcosa di simile, in piccolo: una regia che fa parlare più personas. Prima di vedere l'iter, ecco gli strumenti, una riga ciascuno.
Claude è la chat: con un Progetto tieni istruzioni e file, e apri una chat per persona. È la strada accessibile.
Cowork è Claude Desktop che lavora sui file di una cartella, senza terminale.
Claude Code è l'agente nel terminale: è la strada completa.
Un subagent è un assistente con un contesto suo: per noi, una persona. L'orchestratore è la sessione principale che li lancia e mette insieme i risultati.
La skill è la rubrica di valutazione. MCP collega Claude a dati esterni, e serve solo quando i commenti sono tantissimi. Il plugin impacchetta tutto per darlo al team.

**Per capire tu**
- **Perché Claude Code e non la chat?** Il motivo principale è di metodo: ogni persona deve giudicare senza vedere le altre, altrimenti si influenzano. In Claude Code ogni subagent ha un contesto separato, quindi questo succede per costruzione. In più lavorano in parallelo, tutto finisce in file e il test si può ripetere identico.
- **Perché allora anche la chat?** Perché non tutti nel team usano il terminale. Su claude.ai si ottiene la stessa indipendenza aprendo una chat per persona: le chat non si vedono tra loro. Il prezzo è che l'orchestratore sei tu e copi a mano le risposte.
- **Contesto**: tutto quello che il modello «vede» in una conversazione, cioè istruzioni, file e messaggi. Contesti separati vuol dire che una persona non legge cosa ha scritto l'altra.
- **Agent teams**: in Claude Code esiste anche un modo in cui gli agenti si parlano direttamente. È sperimentale e costa molti più token. Per una discussione a turni basta l'orchestratore.
- **Cowork**: non l'abbiamo provato con il kit. Se chiedono, dillo.
- **MCP** (Model Context Protocol): lo standard per collegare Claude a strumenti e dati, come Google Drive o un database. Su claude.ai si chiamano connettori.

## Slide 4 · Il piano

**Cosa dici**
L'iter ha sei fasi: obiettivo, dati, dossier, setup, esecuzione, confronto con persone vere. Per i dati ci sono due percorsi: A usa i dati interni del cliente, come customer care e survey; B usa materiale pubblico, come recensioni e forum. Con il percorso B serve circa una settimana, con il percorso A due, soprattutto per i tempi del GDPR.
*(Apri il riquadro.)* Il rischio più grande è fermarsi alla sintesi delle personas. La fase 6 non è facoltativa.

**Per capire tu**
- Le stime valgono per un pilota su una pagina, con tre personas, fatto da una persona accanto al lavoro normale. La lampadina sotto le colonne apre il dettaglio.
- Il setup costa circa 2 ore solo la prima volta. Poi il kit si riusa.

## Slide 5 · Scegliere la pagina

**Cosa dici**
Prima di accendere qualsiasi agente decidiamo tre cose. La pagina: una sola, con prezzi e condizioni. I segmenti: tre, definiti per comportamento, non per età. La soglia: per esempio, le personas devono trovare almeno il 70% dei problemi che trovano i tester. Va scritta prima di vedere i risultati.
E le domande sono sempre queste quattro: spiegami con parole tue cosa offre, cosa non ti è chiaro, di cosa diffidi, cosa ti farebbe chiudere la pagina.

**Per capire tu**
- La prima domanda, la parafrasi, è la più utile: se la persona spiega male l'offerta, il testo non è chiaro. Non c'è bisogno di chiederle un voto.
- La soglia si decide prima per non adattarla ai risultati («il 55% va bene lo stesso»).
- Le stesse domande vanno poi ai tester veri, altrimenti il confronto non si può fare.

## Slide 6 · Torna da me

**Cosa dici**
In Black Mirror c'è un episodio in cui una donna ricostruisce il compagno morto a partire dai suoi messaggi. Noi facciamo lo stesso con i clienti: le personas nascono dai loro commenti.
Percorso A, dati interni: ticket, chiamate, chat, NPS. Sono i dati migliori, ma vanno anonimizzati con il DPO del cliente e servono giorni.
Percorso B, materiale pubblico: recensioni negli store, forum, social. Si parte subito, ma sono voci più estreme e spesso parlano di disservizi, non del copy.
*(Apri il riquadro.)* In entrambi i casi chi scrive ha quasi sempre un problema: le personas saranno più arrabbiate della media. Lo dichiariamo.

**Per capire tu**
- **DPO** (Data Protection Officer): il responsabile della protezione dei dati del cliente. Va coinvolto prima di toccare qualsiasi dato dei clienti.
- **Anonimizzare**: togliere nomi, numeri, indirizzi e codici cliente, anche dentro il testo libero («sono Mario Rossi, il mio numero è…»).
- **NPS**: Net Promoter Score, il questionario «quanto ci consiglieresti?» con il commento libero.
- Percorso B: si copiano solo il testo e il link, mai il nome utente, e si rispettano le condizioni d'uso dei siti.

## Slide 7 · Niente descrizioni inventate

**Cosa dici**
Il dossier è un file per segmento, ed è il cuore di tutto. Contiene i comportamenti, le fonti e, soprattutto, le frasi vere dei clienti, ognuna con un codice, come P-03. Contiene anche le obiezioni e i buchi, cioè i temi su cui non abbiamo dati.
*(Apri il riquadro.)* Senza frasi vere la persona ripiega sullo stereotipo. Nello studio di Park le personas descritte a parole concordavano più con lo stereotipo che con la persona vera.

**Per capire tu**
- I codici servono a verificare: ogni giudizio della persona deve citare un codice, e tu puoi andare a vedere la frase originale.
- I **buchi** servono all'astensione: se la persona «chi preferisce chiamare» non ha commenti sui vincoli, sui vincoli deve rispondere «non ho elementi».
- I dossier del kit sono per WindTre: citazioni copiate parola per parola da recensioni Trustpilot (lette il 14/12/2026), con data e link, senza nomi. Il 68% delle recensioni WindTre su Trustpilot ha una stella e abbiamo letto soprattutto quelle: le personas sono più critiche della media. Reddit e FibraClick non si sono lasciati leggere in automatico; il tutorial spiega come aggiungerli a mano.

## Slide 8 · Lei, in parallelo

**Cosa dici**
In Claude Code l'architettura è questa. L'orchestratore è un comando, `/test-copy`. Per ogni dossier lancia un subagent «persona», che legge solo il suo dossier. Tutte seguono la stessa rubrica, che è una skill. Un MCP per cercare nei commenti si aggiunge solo quando i commenti sono migliaia. A destra c'è la cartella del kit: è tutto qui.
*(Apri il riquadro.)* Il rischio è la contaminazione: se le personas si leggono prima di giudicare, convergono. Per questo i giudizi del primo round si salvano prima della discussione.

**Per capire tu**
- `.claude/commands/test-copy.md` è un file di testo con le istruzioni per l'orchestratore. Il comando `/test-copy` lo esegue.
- `.claude/agents/persona.md` definisce il subagent: chi è, quali strumenti può usare (solo lettura dei file) e le regole.
- `.claude/skills/rubrica-copy/SKILL.md` è la rubrica. La stessa si carica su claude.ai come file del Progetto.
- È un'unica persona generica che l'orchestratore lancia più volte con dossier diversi. Per aggiungere una persona basta aggiungere un dossier.

## Slide 9 · Minority Report

**Cosa dici**
In Minority Report i tre veggenti a volte non sono d'accordo, e quel disaccordo viene nascosto. Noi facciamo il contrario: lo conserviamo.
L'esecuzione ha tre round. Nel primo le personas lavorano da sole, in parallelo. Nel secondo leggono i giudizi anonimi delle altre e possono cambiare idea solo davanti a una prova. Nel terzo fanno il card sorting: ogni messaggio della pagina va in una pila, cioè chiaro, non lo capisco, non mi fido, non mi interessa. La sintesi ha una sezione per i problemi visti da una sola persona.
*(Apri il riquadro.)* Le personas si danno ragione più delle persone vere, e perdono le risposte rare.

**Per capire tu**
- **Card sorting**: un metodo UX in cui le persone raggruppano delle «carte», qui i messaggi della pagina, in categorie. È «chiuso» quando le categorie sono date, come le nostre quattro pile.
- **Accordo**: per ogni carta si conta quante personas l'hanno messa nella stessa pila (2 su 3, 3 su 3). Le carte senza maggioranza sono le più interessanti da portare ai tester.
- **Controllo di coerenza**: l'orchestratore rifà la stessa domanda a una persona. Se cambia molti voti, quella persona è instabile e i suoi giudizi valgono meno.
- Il dato 46% contro 29% viene da Artificial Societies, un fornitore: è un dato loro, non verificato da terzi. Va in direzione di quello che dice NN/g sulle risposte rare che spariscono.

## Slide 10 · Il test Voight-Kampff

**Cosa dici**
In Blade Runner il test Voight-Kampff distingue i replicanti dagli umani. Noi facciamo lo stesso, al contrario: stesse domande a sintetici e umani, e guardiamo dove divergono. Servono 5–8 persone che non hanno scritto il copy, con lo stesso testo e le stesse domande. Misuriamo quanti problemi trovano entrambi, quanti falsi allarmi danno le personas e se l'ordine di gravità è lo stesso. Se non si raggiunge la soglia, si rivedono i dossier. Se ancora non si raggiunge, le personas servono solo a preparare le domande.

**Per capire tu**
- **Problemi trovati da entrambi** (*hit rate*): dei problemi dei tester, quanti hanno trovato anche le personas.
- **Falsi allarmi**: problemi segnalati solo dalle personas. Non sono per forza sbagliati, ma vanno verificati.
- Per un pilota interno vanno bene colleghi di altri team.

## Slide 11 · Mi dispiace, Dave

**Cosa dici**
HAL in 2001 rifiuta di aprire la porta. Le nostre personas devono saper rifiutare alcune domande. Non chiediamo quanto pagherebbero o se comprerebbero: su questo le simulazioni sono più razionali delle persone. Non le usiamo per l'accessibilità, che va verificata con persone con disabilità. Non aspettiamoci da loro i casi rari. E non prendiamo decisioni finali sui loro risultati.
«Non ho elementi» è la risposta giusta quando il dossier non copre il tema. E ogni risultato porta la stessa etichetta: ipotesi da personas sintetiche, non testata con utenti.

**Per capire tu**
- Lo studio di Park ha visto che i dati ricchi migliorano molto le risposte su opinioni e personalità, ma non le scelte economiche: lì le simulazioni restano «iper-razionali».
- Una persona che non si astiene mai è un segnale d'allarme: probabilmente inventa.

## Slide 12 · Benvenuti nel deserto del reale

**Cosa dici**
È la frase di Morpheus in Matrix, quando Neo vede il mondo vero. Proviamo adesso, su una pagina WindTre, con tre clienti costruiti dalle recensioni pubbliche su Trustpilot.

**Demo (10 minuti), strada accessibile**
1. Apri il Progetto in Claude Desktop, già preparato prima: istruzioni, rubrica, tre dossier e `pagina-windtre.md` (oppure `pagina-esempio.md`).
2. Apri tre chat e incolla il prompt della persona, cambiando il dossier. Lancia le tre di seguito.
3. Mentre rispondono, mostra la pagina: il prezzo in evidenza, gli asterischi, i vincoli, il «fino a».
4. Leggi una risposta ad alta voce: le citazioni [P-xx] e almeno un «Non ho elementi».
5. Incolla le tre risposte nella chat moderatrice e mostra la sintesi con il minority report.
6. Chiedi al team: siete d'accordo con loro? Dove no?

**Strada completa**: mostra una sintesi già prodotta da Claude Code in `risultati/`, preparata prima della presentazione.

**Per capire tu**
- Prepara tutto prima: il Progetto con i file caricati e un'esecuzione di `/test-copy` già fatta, nel caso la rete sia lenta.
- Cosa aspettarsi: «chi cerca il prezzo vero» cerca costi extra, aumenti e vincoli; «chi preferisce chiamare» cerca un numero e una persona, e diffida dell'assistente virtuale; «chi lavora da casa» chiede velocità reale e tempi del tecnico. Sui buchi devono astenersi: per esempio «chi lavora da casa» non ha commenti sul «fino a» né sui prezzi. Se ne parla senza dire «Non ho elementi», sta inventando: è un buon momento da mostrare al team.

## Slide 13 · Ho visto cose…

**Cosa dici**
«Ho visto cose che voi umani…»: qui ci sono le fonti, da leggere con calma. Nel link trovate il tutorial e il kit per rifarlo. Domande?

**Per capire tu**
- La lampadina «Altre letture e piattaforme» apre le piattaforme commerciali (Synthetic Users, Artificial Societies, Evidenza, Aaru) e gli altri paper.
- Se chiedono «perché non comprare una piattaforma?»: le piattaforme fanno la stessa cosa, ma il vantaggio vero sono i dati del cliente, che loro non hanno. E i loro numeri di accuratezza non sono verificati da terzi.
