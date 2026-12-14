import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Orbit } from "next/font/google";
import approfondimenti from "@/data/approfondimenti.json";
import { asset } from "@/lib/asset";
import Deck, { type Slide } from "./Deck";
import s from "./presentazione.module.css";

// Stessi caratteri del deck di Libby: Orbit per i titoli, Inter per il testo
const orbit = Orbit({ variable: "--font-orbit", subsets: ["latin"], weight: "400" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Io e Caterina · Clienti sintetici per testare il copy telco",
  description: "Un iter per testare il copy di un sito telco con personas sintetiche, e i suoi limiti.",
};

const KIT = "https://github.com/caterinacozzoli/io-e-caterina/tree/main/kit";

// Icone Lucide al tratto (come in Libby)
const ICONE = {
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
    </>
  ),
  "file-text": (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
    </>
  ),
  "code-xml": <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16" />,
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  "clipboard-check": (
    <>
      <rect width="8" height="4" x="8" y="2" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  message: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  layers: (
    <>
      <path d="m12 2 10 5-10 5L2 7z" />
      <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
    </>
  ),
};

function Icona({ nome }: { nome: keyof typeof ICONE }) {
  return (
    <svg className={s.icona} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={0.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONE[nome]}
    </svg>
  );
}

type Id = keyof typeof approfondimenti;

// La lampadina accanto al testo: Deck apre il pannello leggendo data-piu
function Piu({ id, children }: { id: Id; children: ReactNode }) {
  return (
    <button type="button" className={s.piu} data-piu={id} aria-haspopup="dialog">
      {children}
      <span className={s.segno} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2ZM9 20h6v.5a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 20.5Z" />
        </svg>
      </span>
      <span className="sr-only">, approfondimento</span>
    </button>
  );
}

function Freccia() {
  return <span className={s.freccia} aria-hidden="true" />;
}

function Voce({
  etichetta,
  icona,
  titolo,
  piu,
  freccia,
  tempo,
  children,
}: {
  etichetta?: string;
  icona?: keyof typeof ICONE;
  titolo: ReactNode;
  piu?: Id;
  freccia?: boolean;
  tempo?: ReactNode;
  children?: ReactNode;
}) {
  // Nel sorgente il titolo viene prima dell'etichetta (ordine di lettura); il CSS la riporta sopra
  return (
    <div className={`${s.voce} ${etichetta ? s.conEtichetta : ""}`}>
      <h3 className={s.voceTitolo}>{piu ? <Piu id={piu}>{titolo}</Piu> : titolo}</h3>
      {etichetta && <p className={s.etichetta}>{etichetta}</p>}
      {icona && (
        <div className={s.simbolo}>
          <Icona nome={icona} />
          {freccia && <Freccia />}
        </div>
      )}
      {children && <p className={s.descrizione}>{children}</p>}
      {tempo && <p className={s.tempo}>{tempo}</p>}
    </div>
  );
}

// Riquadro sempre aperto, per i concetti
function Riquadro({ titolo, piu, children }: { titolo: string; piu?: Id; children: ReactNode }) {
  return (
    <div className={s.perche}>
      <h3 className={s.etichetta}>{piu ? <Piu id={piu}>{titolo}</Piu> : titolo}</h3>
      <p>{children}</p>
    </div>
  );
}

// "Rischio · contromisura": chiuso, si apre col mouse sopra (Deck.tsx), clic o Invio
function Rischio({ tema, rischio, contromisura }: { tema: string; rischio: ReactNode; contromisura: ReactNode }) {
  return (
    <details className={`${s.perche} ${s.apribile}`}>
      <summary className={s.etichetta}>
        Rischio · {tema}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className={s.rischio}>
        <p>
          <strong>Rischio.</strong> {rischio}
        </p>
        <p>
          <strong>Contromisura.</strong> {contromisura}
        </p>
      </div>
    </details>
  );
}

const STRUMENTI: [string, Id, string, string][] = [
  ["Claude", "claude", "La chat; un Progetto tiene istruzioni e file", "Strada accessibile: una chat per persona"],
  ["Cowork", "cowork", "Claude Desktop che lavora sui file di una cartella", "Via di mezzo, senza terminale"],
  ["Claude Code", "claude-code", "L'agente nel terminale, sul computer", "Strada completa: tutto in file, ripetibile"],
  ["Subagent", "subagent", "Un assistente con contesto suo, rende il risultato", "Una persona = un subagent, giudizi indipendenti"],
  ["Orchestratore", "subagent", "La sessione principale che lancia i subagent", "Fa la moderatrice e scrive la sintesi"],
  ["Skill", "skill", "Istruzioni caricate quando servono", "La rubrica di valutazione"],
  ["MCP", "mcp", "Collega Claude a dati e strumenti esterni", "Cercare nei commenti, quando sono tanti"],
  ["Plugin", "plugin", "Pacchetto di skill, agenti e connettori", "Distribuire il kit al team"],
];

const ALBERO_KIT = [
  ["kit/", ""],
  ["├── .claude/commands/test-copy.md", "orchestratore"],
  ["├── .claude/agents/persona.md", "subagent"],
  ["├── .claude/skills/rubrica-copy/", "skill"],
  ["├── dossier/*.md", "un file per segmento"],
  ["├── copy/offerta-fibra.md", "il testo"],
  ["└── risultati/", "round e sintesi"],
];

const ALBERO_DOSSIER = [
  ["## Segmento", ""],
  ["- Confronta almeno tre offerte", ""],
  ["## Fonti", ""],
  ["| Percorso | B · pubblico |", ""],
  ["## Le sue parole", ""],
  ["- [P-03] «Attivazione gratis… e poi", ""],
  ["  se te ne vai la paghi a rate»", ""],
  ["## Buchi", ""],
  ["- Assistenza: nessun commento", "→ «Non ho elementi»"],
];

function Albero({ righe, didascalia, larghezza }: { righe: string[][]; didascalia: string; larghezza: number }) {
  return (
    <figure className={s.foto}>
      <pre className={s.albero}>
        {righe.map(([nome, nota], k) => (
          <span key={k}>
            {nota ? nome.padEnd(larghezza) : nome}
            {nota && <span className={s.nota}>{nota}</span>}
          </span>
        ))}
      </pre>
      <figcaption className={s.etichetta}>{didascalia}</figcaption>
    </figure>
  );
}

const FONTI: [string, string][] = [
  ["Park et al., AI Simulations Grounded in Rich Self-Reports (Stanford)", "https://arxiv.org/abs/2411.10109"],
  ["Wang, Morgenstern, Dickerson, LLMs that replace human participants… (Nature Machine Intelligence)", "https://arxiv.org/abs/2402.01908"],
  ["Truss, PersonaCite (CHI 2026)", "https://arxiv.org/abs/2601.22288"],
  ["Argyle et al., Out of One, Many (Political Analysis, 2023)", "https://arxiv.org/abs/2209.06899"],
  ["Lu et al., UXAgent (CHI 2025)", "https://arxiv.org/abs/2502.12561"],
  ["NN/g, Synthetic Users: If, When, and How", "https://www.nngroup.com/articles/synthetic-users/"],
  ["NN/g, Synthetic Users vs. Human Respondents", "https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/"],
  ["Glasgow Research, Synthetic Users in UX Research", "https://blog.glasgow.works/blog/synthetic-users-ux-research/"],
  ["UX Collective, Are synthetic users (really) the future of UX research?", "https://uxdesign.cc/are-synthetic-users-really-the-future-of-ux-research-fd76fcb479ec"],
  ["Artificial Societies, valutazione (dati del fornitore)", "https://societies.ai/eval"],
];

function LinkEsterno({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (si apre in una nuova scheda)</span>
    </a>
  );
}

const SLIDES: Slide[] = [
  {
    titolo: "Io e Caterina",
    fase: "Personas sintetiche · Copy telco",
    sintesi: "Clienti sintetici per testare il copy telco",
    layout: s.copertina,
    corpo: (
      <>
        <p className={s.oratori}>Caterina Maria Cozzoli</p>
        <p className={s.dettaglio}>
          Con un omaggio a <i>Io e Caterina</i> di Alberto Sordi (1980), il film della robot domestica che impara a imitare una persona.
        </p>
      </>
    ),
  },
  {
    titolo: "Ex Machina",
    fase: "Cosa dice la ricerca",
    sintesi: "Il test di Turing dei clienti: cosa rende credibile una persona sintetica.",
    layout: s.fasi,
    corpo: (
      <>
        <div className={s.colonne}>
          <Voce etichetta="Park et al. · Stanford" icona="database" titolo="Dati veri, non descrizioni" piu="park">
            Una persona descritta a parole è accurata quanto età e genere (60%). Con interviste e survey reali sale al 73%.
          </Voce>
          <Voce etichetta="Wang et al. · Nature MI" icona="users" titolo="Comportamenti, non identità" piu="wang">
            Se definisci le personas per età o genere, il modello le descrive come le vede chi sta fuori dal gruppo, e appiattisce le risposte.
          </Voce>
          <Voce etichetta="PersonaCite · CHI 2026" icona="file-text" titolo="Prove o silenzio" piu="personacite">
            Ogni risposta cita un commento reale. Se non ci sono prove, la persona lo dice invece di inventare.
          </Voce>
        </div>
        <div className={s.dueRiquadri}>
          <Riquadro titolo="Il punto fermo" piu="nng">
            Per Nielsen Norman Group gli utenti sintetici servono a preparare la ricerca e a trovare ipotesi, non a prendere decisioni.
          </Riquadro>
          <Rischio
            tema="la compiacenza"
            rischio="I modelli tendono a dare ragione: approvano ogni testo in modo vago."
            contromisura="Non chiedere mai «ti piace?». Chiedi di spiegare il testo con parole proprie e di indicare dove ci si blocca."
          />
        </div>
      </>
    ),
  },
  {
    titolo: "Lei, lui, l'orchestratore",
    fase: "Gli strumenti",
    sintesi: "Come in Her, una voce sola che parla con tanti: cosa fa ogni strumento, in una riga.",
    layout: s.strumenti,
    corpo: (
      <table className={s.tabella}>
        <caption className="sr-only">Gli strumenti di Claude e a cosa servono per le personas sintetiche</caption>
        <thead>
          <tr>
            <th scope="col">Strumento</th>
            <th scope="col">Cos&apos;è</th>
            <th scope="col">Per le personas</th>
          </tr>
        </thead>
        <tbody>
          {STRUMENTI.map(([nome, id, cosa, uso]) => (
            <tr key={nome}>
              <th scope="row">
                <Piu id={id}>{nome}</Piu>
              </th>
              <td>{cosa}</td>
              <td>{uso}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
  {
    titolo: "Il piano",
    fase: "L'iter",
    sintesi: "Sei fasi, due percorsi per i dati: A con i dati interni, B con materiale pubblico.",
    layout: `${s.fasi} ${s.piano}`,
    corpo: (
      <>
        <div className={s.colonne}>
          <Voce etichetta="Fase 1" icona="target" titolo="Obiettivo" freccia tempo="~1 h">
            Pagina, domande, soglia
          </Voce>
          <Voce etichetta="Fase 2" icona="database" titolo="Dati" freccia tempo={<>A 1–3 g<br />B ½ g</>}>
            Interni o pubblici
          </Voce>
          <Voce etichetta="Fase 3" icona="file-text" titolo="Dossier" freccia tempo={<>A ~1 g<br />B ~2 h</>}>
            Un file per segmento
          </Voce>
          <Voce etichetta="Fase 4" icona="layers" titolo="Setup" freccia tempo="~2 h">
            Orchestratore e personas
          </Voce>
          <Voce etichetta="Fase 5" icona="message" titolo="Esecuzione" freccia tempo="~30 min">
            Giudizi, discussione, card sorting
          </Voce>
          <Voce etichetta="Fase 6" icona="clipboard-check" titolo="Confronto" tempo="2–3 g">
            5–8 tester reali
          </Voce>
        </div>
        <p className={s.nota}>
          <Piu id="tempi">Stime per un pilota su una pagina con tre personas</Piu>: circa una settimana con il percorso B, due con il percorso A.
        </p>
        <Rischio
          tema="saltare la fase 6"
          rischio="Fermarsi alla sintesi delle personas e trattarla come un risultato."
          contromisura="Il confronto con persone vere fa parte dell'iter. Finché non c'è, ogni risultato resta un'ipotesi."
        />
      </>
    ),
  },
  {
    titolo: "Scegliere la pagina",
    fase: "Fase 1 · Obiettivo",
    sintesi: "Prima di accendere qualsiasi agente: cosa testiamo, come, e quando diremo che ha funzionato.",
    layout: s.duo,
    corpo: (
      <>
        <div className={s.pila}>
          <div className={s.righe}>
            <Voce titolo="Pagina">Una sola, con prezzi e condizioni: per esempio un&apos;offerta fibra</Voce>
            <Voce titolo="Segmenti" piu="wang">Tre, definiti per comportamento: chi confronta i prezzi, chi preferisce chiamare, chi lavora da casa</Voce>
            <Voce titolo="Soglia" piu="confronto">Scritta prima: per esempio, le personas trovano almeno il 70% dei problemi dei tester</Voce>
          </div>
          <Rischio
            tema="le domande che cambiano"
            rischio="Se personas e tester ricevono domande diverse, il confronto della fase 6 non si può fare."
            contromisura="Domande e soglia si scrivono una volta e restano uguali per tutti."
          />
        </div>
        <div className={s.perche}>
          <h3 className={s.etichetta}>
            <Piu id="domande">Le quattro domande</Piu>
          </h3>
          <ol className={s.passi}>
            <li>Spiega con parole tue cosa offre e quanto costa davvero.</li>
            <li>Cosa non ti è chiaro?</li>
            <li>Di cosa diffidi?</li>
            <li>Cosa ti farebbe chiudere la pagina?</li>
          </ol>
        </div>
      </>
    ),
  },
  {
    titolo: "Torna da me",
    fase: "Fase 2 · I dati",
    sintesi: "In Black Mirror Ash rinasce dai suoi messaggi. Le personas, dai commenti dei clienti.",
    layout: s.percorsi,
    corpo: (
      <>
        <div className={s.pila}>
          <h3 className={s.voceTitolo}>
            <Piu id="percorso-a">A · Dati interni</Piu>
          </h3>
          <div className={s.righe}>
            <Voce titolo="Fonti">Ticket, chiamate e chat trascritte, NPS, survey</Voce>
            <Voce titolo="Tempo">1–3 giorni: export e anonimizzazione con il DPO</Voce>
            <Voce titolo="Pro">Parlano di quel servizio e di quel sito</Voce>
            <Voce titolo="Contro">GDPR, tempi del cliente</Voce>
          </div>
        </div>
        <div className={s.pila}>
          <h3 className={s.voceTitolo}>
            <Piu id="percorso-b">B · Materiale pubblico</Piu>
          </h3>
          <div className={s.righe}>
            <Voce titolo="Fonti">Store delle app, forum, social, recensioni</Voce>
            <Voce titolo="Tempo">½ giornata: 30–50 commenti per segmento</Voce>
            <Voce titolo="Pro">Si parte subito, nessun dato del cliente</Voce>
            <Voce titolo="Contro">Voci estreme, spesso parlano d&apos;altro</Voce>
          </div>
        </div>
        <Rischio
          tema="il bias del lamento"
          rischio="Chi chiama l'assistenza o scrive una recensione ha quasi sempre un problema: le personas saranno più arrabbiate della media."
          contromisura="Dichiararlo nella tabella Fonti di ogni dossier e, quando si può, aggiungere survey e dati di navigazione."
        />
      </>
    ),
  },
  {
    titolo: "Niente descrizioni inventate",
    fase: "Fase 3 · Il dossier",
    sintesi: "Un file per segmento, fatto di frasi vere con la loro fonte.",
    layout: s.duo,
    corpo: (
      <>
        <div className={s.pila}>
          <div className={s.righe}>
            <Voce titolo="Segmento">3–4 comportamenti osservabili, niente età o genere</Voce>
            <Voce titolo="Fonti">Percorso, numero di commenti, periodo, canali</Voce>
            <Voce titolo="Le sue parole" piu="dossier">Citazioni con identificativo, per esempio [P-03]</Voce>
            <Voce titolo="Obiezioni">Malintesi e dubbi, ognuno con le sue citazioni</Voce>
            <Voce titolo="Buchi" piu="astensione">I temi senza dati: lì la persona tace</Voce>
          </div>
          <Rischio
            tema="lo stereotipo"
            rischio="Senza citazioni la persona ripiega sullo stereotipo: in Park le personas descritte concordano al 75% con lo stereotipo, al 60% con la persona vera."
            contromisura="Ogni riga del dossier è una frase vera con la sua fonte."
          />
        </div>
        <Albero righe={ALBERO_DOSSIER} larghezza={32} didascalia="Un estratto di dossier/prezzo-vero.md" />
      </>
    ),
  },
  {
    titolo: "Lei, in parallelo",
    fase: "Fase 4 · L'architettura",
    sintesi: "Samantha parla con migliaia di persone insieme. Il nostro orchestratore, con tre personas.",
    layout: `${s.duo} ${s.architettura}`,
    corpo: (
      <>
        <div className={s.pila}>
          <div className={s.righe}>
            <Voce titolo="Orchestratore" piu="subagent">Il comando /test-copy: lancia le personas, rende anonimi i giudizi, scrive la sintesi</Voce>
            <Voce titolo="Persona" piu="claude-code">Un subagent per dossier: contesto suo, legge solo il proprio dossier</Voce>
            <Voce titolo="Rubrica" piu="skill">Una skill: domande, criteri, card sorting, formato</Voce>
            <Voce titolo="Ricerca" piu="mcp">Un MCP sui commenti, solo quando sono migliaia</Voce>
          </div>
          <Rischio
            tema="la contaminazione"
            rischio="Se le personas leggono i giudizi delle altre prima di dare il proprio, convergono sulla stessa opinione."
            contromisura="Un subagent per persona, con contesto separato. I giudizi del primo round si salvano prima della discussione."
          />
        </div>
        <Albero righe={ALBERO_KIT} larghezza={35} didascalia="La cartella del kit" />
      </>
    ),
  },
  {
    titolo: "Minority Report",
    fase: "Fase 5 · L'esecuzione",
    sintesi: "Prima ognuno da solo, poi la discussione, poi il card sorting. E il dissenso si conserva.",
    layout: s.fasi,
    corpo: (
      <>
        <div className={s.colonne}>
          <Voce etichetta="Round 1" icona="users" titolo="Da sole" piu="esecuzione" freccia>
            Ogni persona risponde alle quattro domande e vota i criteri, in parallelo.
          </Voce>
          <Voce etichetta="Round 2" icona="message" titolo="Discussione" freccia>
            Legge i giudizi anonimi delle altre. Cambia idea solo davanti a una prova.
          </Voce>
          <Voce etichetta="Round 3" icona="layers" titolo="Card sorting" freccia>
            Ogni messaggio in una pila: chiaro, non lo capisco, non mi fido, non mi interessa.
          </Voce>
          <Voce etichetta="Sintesi" icona="file-text" titolo="Minority report">
            Problemi condivisi, problemi visti da una sola persona, temi senza dati.
          </Voce>
        </div>
        <Rischio
          tema="il consenso finto"
          rischio="Le personas si danno ragione più delle persone vere (46% dei turni contro 29% nei focus group di Artificial Societies) e perdono le risposte rare."
          contromisura="Un solo round di discussione, card sorting fatto da sole, una sezione per il dissenso e un controllo di coerenza rilanciando la stessa domanda."
        />
      </>
    ),
  },
  {
    titolo: "Il test Voight-Kampff",
    fase: "Fase 6 · Il confronto",
    sintesi: "Come in Blade Runner: stesse domande a sintetici e umani, e si guarda dove divergono.",
    layout: s.duo,
    corpo: (
      <>
        <div className={s.righe}>
          <Voce titolo="Tester" piu="confronto">5–8 persone che non hanno scritto il copy e non sono nei dati</Voce>
          <Voce titolo="Materiale">Stesso testo, stesse quattro domande, stesso card sorting</Voce>
          <Voce titolo="Misure">Problemi trovati da entrambi, falsi allarmi, ordine di gravità</Voce>
          <Voce titolo="Se non passa">Si rivedono i dossier e si rifà il giro. Se non passa ancora, le personas servono solo a preparare le domande</Voce>
        </div>
        <div className={s.pila}>
          <Riquadro titolo="Il ciclo">
            I risultati dei tester tornano nei dossier: le personas migliorano a ogni giro. Si rifà il confronto quando cambiano offerte o pubblico.
          </Riquadro>
          <Rischio
            tema="il confronto truccato"
            rischio="Tester che hanno scritto il copy, o i cui commenti sono già nei dossier, fanno sembrare le personas più brave di quanto siano."
            contromisura="Tester esterni ai dati e soglia decisa nella fase 1."
          />
        </div>
      </>
    ),
  },
  {
    titolo: "Mi dispiace, Dave",
    fase: "I limiti",
    sintesi: "Come HAL in 2001: ci sono domande a cui la persona sintetica non deve rispondere.",
    layout: s.duo,
    corpo: (
      <>
        <div className={s.righe}>
          <Voce titolo="Prezzo e acquisto" piu="park">«Quanto pagheresti?» «Lo compreresti?»: le simulazioni restano più razionali delle persone</Voce>
          <Voce titolo="Accessibilità">Si verifica con persone con disabilità, non con personas</Voce>
          <Voce titolo="Casi rari">I modelli danno la risposta più comune e perdono le eccezioni</Voce>
          <Voce titolo="Decisioni finali">Lancio, approvazione del copy, prove per il cliente</Voce>
        </div>
        <div className={s.pila}>
          <figure className={s.citazione}>
            <blockquote>
              <p>«Non ho elementi.»</p>
            </blockquote>
            <figcaption className={s.dettaglio}>
              <Piu id="astensione">La risposta giusta</Piu> quando il dossier non copre il tema.
            </figcaption>
          </figure>
          <Riquadro titolo="L'etichetta su ogni risultato">Ipotesi da personas sintetiche, non testata con utenti.</Riquadro>
        </div>
      </>
    ),
  },
  {
    titolo: "Benvenuti nel deserto del reale",
    fase: "Demo",
    sintesi: "Proviamo adesso: tre clienti WindTre costruiti da recensioni vere.",
    layout: s.demo,
    corpo: (
      <>
        <div className={s.pila}>
          <p className={s.linkPrototipo}>
            <a href={asset("/tutorial/")}>Apri il tutorial</a>
          </p>
          <p className={`${s.dettaglio} ${s.sottolinea}`}>
            <LinkEsterno href={KIT}>La cartella del kit su GitHub</LinkEsterno>
          </p>
          <p className={s.nota}>I dossier citano recensioni pubbliche su Trustpilot, soprattutto da una stella: le personas sono più critiche della media.</p>
        </div>
        <ol className={s.passi}>
          <li>
            <h3 className={s.voceTitolo}>
              <Piu id="demo-claudeai">Strada accessibile · Claude Desktop</Piu>
            </h3>
            <p className={s.descrizione}>Un Progetto con rubrica e dossier, una chat per persona, una chat moderatrice.</p>
          </li>
          <li>
            <h3 className={s.voceTitolo}>
              <Piu id="demo-code">Strada completa · Claude Code</Piu>
            </h3>
            <p className={s.descrizione}>
              <code>/test-copy copy/offerta-fibra.md</code> e si legge la sintesi.
            </p>
          </li>
          <li>
            <h3 className={s.voceTitolo}>Insieme</h3>
            <p className={s.descrizione}>Le personas sono d&apos;accordo con noi? Dove no, chi ha ragione?</p>
          </li>
        </ol>
      </>
    ),
  },
  {
    titolo: "Ho visto cose…",
    fase: "Fonti",
    sintesi: "…che voi umani potete leggere con calma.",
    layout: s.fonti,
    corpo: (
      <>
        <ul role="list" className={`${s.link} ${s.elencoFonti}`}>
          {FONTI.map(([testo, url]) => (
            <li key={url}>
              <LinkEsterno href={url}>{testo}</LinkEsterno>
            </li>
          ))}
        </ul>
        <p className={`${s.dettaglio} ${s.sottolinea}`}>
          Caterina Maria Cozzoli · <a href={asset("/tutorial/")}>Tutorial e kit</a> ·{" "}
          <Piu id="altre-fonti">Altre letture e piattaforme</Piu>
        </p>
      </>
    ),
  },
];

export default function Presentazione() {
  return <Deck slides={SLIDES} approfondimenti={approfondimenti} className={`${orbit.variable} ${inter.variable}`} />;
}
