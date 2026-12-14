import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { Inter, Orbit } from "next/font/google";
import { asset } from "@/lib/asset";
import s from "./tutorial.module.css";

const orbit = Orbit({ variable: "--font-orbit", subsets: ["latin"], weight: "400" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tutorial · Io e Caterina",
  description: "Come provare un test del copy con tre personas sintetiche: su claude.ai o con Claude Code.",
};

const REPO = "https://github.com/caterinacozzoli/io-e-caterina";
const KIT = `${REPO}/tree/main/kit`;
const FILE = (p: string) => `${REPO}/blob/main/kit/${p}`;

// I prompt si leggono dai file del kit in fase di build: una sola fonte, niente copie da allineare
const kit = (p: string) => readFileSync(join(process.cwd(), "kit", p), "utf8");
const blocchi = (p: string) => [...kit(p).matchAll(/```\n([\s\S]*?)```/g)].map((m) => m[1].trimEnd());
const testo = (p: string) => kit(p).replace(/^# .*\n+/, "").trim();

function LinkEsterno({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (si apre in una nuova scheda)</span>
    </a>
  );
}

function Codice({ etichetta, children }: { etichetta: string; children: string }) {
  return (
    <figure className={s.codice}>
      <figcaption>{etichetta}</figcaption>
      <pre>
        <code>{children}</code>
      </pre>
    </figure>
  );
}

export default function Tutorial() {
  const [promptPersona, promptRound2] = blocchi("claude-ai/prompt-persona.md");
  const [promptModeratrice] = blocchi("claude-ai/prompt-moderatrice.md");

  return (
    <div className={`${s.pagina} ${orbit.variable} ${inter.variable}`}>
      <a className={s.salta} href="#contenuto">
        Vai al contenuto
      </a>
      <header className={s.testata}>
        <img src={asset("/loghi/caterina.png")} alt="" width={48} height={48} />
        <p className={s.etichetta}>Caterina fa cose con AI</p>
        <a href={asset("/")}>← Torna alla presentazione</a>
      </header>

      <main id="contenuto" className={s.contenuto}>
        <p className={s.etichetta}>Io e Caterina · Tutorial</p>
        <h1>Tre personas sintetiche giudicano un testo</h1>
        <p className={s.intro}>
          Una prova da 30–60 minuti su un&apos;offerta fibra inventata, con tre dossier dimostrativi. Ci sono due strade: una senza terminale su claude.ai, una completa con
          Claude Code.
        </p>
        <p className={s.avviso}>
          <strong>Prima di iniziare.</strong> I dossier del kit sono scritti per la demo. Per un pilota vero si sostituiscono con frasi vere dei clienti (vedi l&apos;ultima
          sezione). Ogni risultato è un&apos;ipotesi da verificare con persone vere.
        </p>

        <nav aria-labelledby="indice">
          <h2 id="indice" className={s.etichetta}>
            In questa pagina
          </h2>
          <ol className={s.indice}>
            <li>
              <a href="#kit">Il kit</a>
            </li>
            <li>
              <a href="#claudeai">Strada accessibile: claude.ai</a>
            </li>
            <li>
              <a href="#claudecode">Strada completa: Claude Code</a>
            </li>
            <li>
              <a href="#leggere">Come leggere il risultato</a>
            </li>
            <li>
              <a href="#veri">Dai dossier di prova a quelli veri</a>
            </li>
          </ol>
        </nav>

        <section aria-labelledby="kit">
          <h2 id="kit">1 · Il kit</h2>
          <p>
            Scarica la cartella <LinkEsterno href={KIT}>kit su GitHub</LinkEsterno> (dal repository: <i>Code → Download ZIP</i>, poi tieni solo <code>kit/</code>). Dentro
            trovi:
          </p>
          <ul className={s.elenco}>
            <li>
              <code>dossier/</code>: tre segmenti, cioè chi cerca il prezzo vero, chi preferisce chiamare e chi lavora da casa;
            </li>
            <li>
              <code>copy/offerta-fibra.md</code>: il testo da valutare, con in fondo le 12 carte per il card sorting;
            </li>
            <li>
              <code>.claude/skills/rubrica-copy/SKILL.md</code>: la rubrica, cioè le quattro domande, i criteri e le pile;
            </li>
            <li>
              <code>claude-ai/</code>: istruzioni e prompt per la strada accessibile;
            </li>
            <li>
              <code>.claude/agents/</code> e <code>.claude/commands/</code>: la persona e l&apos;orchestratore per Claude Code.
            </li>
          </ul>
        </section>

        <section aria-labelledby="claudeai">
          <h2 id="claudeai">2 · Strada accessibile: claude.ai</h2>
          <p>Non serve installare niente. L&apos;orchestratore sei tu: copi le risposte da una chat all&apos;altra.</p>

          <h3>Prepara il Progetto (10 minuti)</h3>
          <ol className={s.passi}>
            <li>Su claude.ai apri Progetti e crea un progetto, per esempio «Io e Caterina · test copy».</li>
            <li>
              In <i>Istruzioni</i> incolla il testo qui sotto (è anche in <LinkEsterno href={FILE("claude-ai/istruzioni-progetto.md")}>istruzioni-progetto.md su GitHub</LinkEsterno>).
            </li>
            <li>
              Nei file del Progetto carica <code>SKILL.md</code> (la rubrica), i tre file di <code>dossier/</code> e <code>offerta-fibra.md</code>.
            </li>
          </ol>
          <Codice etichetta="Istruzioni del Progetto">{testo("claude-ai/istruzioni-progetto.md")}</Codice>

          <h3>Round 1: una chat per persona (15 minuti)</h3>
          <ol className={s.passi}>
            <li>Apri una nuova chat nel Progetto e incolla il prompt qui sotto.</li>
            <li>
              Ripeti in altre due chat, cambiando il nome del dossier in <code>preferisce-chiamare.md</code> e <code>lavora-da-casa.md</code>.
            </li>
            <li>Le chat non si vedono tra loro: i giudizi restano indipendenti.</li>
          </ol>
          <Codice etichetta="Prompt per la persona">{promptPersona}</Codice>

          <h3>Round 2: la discussione (facoltativo, 10 minuti)</h3>
          <p>In ogni chat incolla i giudizi delle altre due persone, togliendo i nomi («Persona 1», «Persona 2»), seguiti da questo testo.</p>
          <Codice etichetta="Prompt per la discussione">{promptRound2}</Codice>

          <h3>La sintesi (10 minuti)</h3>
          <p>Apri una chat «moderatrice», incolla questo prompt e sotto le risposte di tutte le personas.</p>
          <Codice etichetta="Prompt per la moderatrice">{promptModeratrice}</Codice>
        </section>

        <section aria-labelledby="claudecode">
          <h2 id="claudecode">3 · Strada completa: Claude Code</h2>
          <p>
            Serve <LinkEsterno href="https://code.claude.com/docs/en/overview">Claude Code</LinkEsterno> installato. L&apos;orchestratore lancia le tre personas in parallelo, ognuna
            come subagent con un contesto suo, poi fa la discussione, il card sorting e la sintesi. Tutto finisce in file.
          </p>
          <ol className={s.passi}>
            <li>Apri il terminale nella cartella del kit e avvia Claude Code.</li>
            <li>Lancia il comando dell&apos;orchestratore con il testo da valutare.</li>
            <li>
              Quando ha finito, apri <code>risultati/&lt;data-ora&gt;/sintesi.md</code>. Accanto trovi i giudizi di ogni round, il card sorting e il controllo di coerenza.
            </li>
          </ol>
          <Codice etichetta="Nel terminale">{"cd kit\nclaude\n/test-copy copy/offerta-fibra.md"}</Codice>
          <p>
            Per cambiare le personas basta aggiungere o togliere file in <code>dossier/</code>: l&apos;orchestratore ne lancia una per ogni file. Per testare un&apos;altra pagina,
            mettila in <code>copy/</code> con le sue carte in fondo.
          </p>
          <p>
            In alternativa, con <LinkEsterno href="https://claude.com/product/cowork">Cowork</LinkEsterno> in Claude Desktop puoi aprire la cartella del kit e chiedere di seguire{" "}
            <code>.claude/commands/test-copy.md</code>. Non l&apos;abbiamo ancora provato con questo kit.
          </p>
        </section>

        <section aria-labelledby="leggere">
          <h2 id="leggere">4 · Come leggere il risultato</h2>
          <ul className={s.elenco}>
            <li>
              <strong>In cima c&apos;è sempre l&apos;etichetta</strong> «Ipotesi da personas sintetiche, non testata con utenti». Resta anche quando la sintesi finisce in una slide.
            </li>
            <li>
              <strong>Problemi condivisi.</strong> Sono i candidati da portare ai tester reali.
            </li>
            <li>
              <strong>Minority report.</strong> I problemi visti da una sola persona: spesso sono i casi rari che i modelli tendono a perdere.
            </li>
            <li>
              <strong>«Non ho elementi».</strong> Indica un buco nel dossier, non un difetto del testo.
            </li>
            <li>
              <strong>Coerenza.</strong> Se una persona rilanciata cambia molti voti, i suoi giudizi valgono meno.
            </li>
            <li>
              <strong>Mai</strong> usare il risultato per decidere prezzi, accessibilità o il lancio del copy.
            </li>
          </ul>
        </section>

        <section aria-labelledby="veri">
          <h2 id="veri">5 · Dai dossier di prova a quelli veri</h2>
          <h3>Percorso B, materiale pubblico (mezza giornata)</h3>
          <ol className={s.passi}>
            <li>Per ogni segmento cerca 30–50 commenti pertinenti: recensioni negli store delle app, forum, social, siti di recensioni.</li>
            <li>Copia solo il testo e il link, mai il nome utente. Rispetta le condizioni d&apos;uso dei siti.</li>
            <li>
              Sostituisci le righe di «Le sue parole» con le citazioni vere, ognuna con il suo identificativo (<code>[P-01]</code>) e il link.
            </li>
            <li>Aggiorna la tabella Fonti (numero di commenti, periodo, canali) e la sezione Buchi.</li>
          </ol>
          <h3>Percorso A, dati interni (1–3 giorni)</h3>
          <ol className={s.passi}>
            <li>Coinvolgi il DPO del cliente prima di toccare i dati.</li>
            <li>Esporta solo testo, data, canale, motivo del contatto e segmento. Togli nomi, numeri, indirizzi e codici cliente, anche nel testo libero.</li>
            <li>Tieni da parte il 20% dei commenti per la verifica finale.</li>
            <li>Costruisci i dossier come sopra, con l&apos;ID del ticket al posto del link.</li>
          </ol>
          <p>
            Poi si passa al confronto con 5–8 tester reali, con le stesse domande. Le fonti e i paper sono nell&apos;ultima slide della{" "}
            <a href={asset("/#13")}>presentazione</a>.
          </p>
        </section>
      </main>
    </div>
  );
}
