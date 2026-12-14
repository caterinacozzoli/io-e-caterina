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
  description: "Tre clienti WindTre sintetici giudicano una pagina: il tutorial con Claude Desktop e il kit da scaricare.",
};

const REPO = "https://github.com/caterinacozzoli/io-e-caterina";
const TRUSTPILOT = "https://it.trustpilot.com/review/windtre.it";

// I prompt si leggono dai file del kit in fase di build: una sola fonte, niente copie da allineare
const kit = (p: string) => readFileSync(join(process.cwd(), "kit", p), "utf8");
const blocchi = (p: string) => [...kit(p).matchAll(/```\n([\s\S]*?)```/g)].map((m) => m[1].trimEnd());
const testo = (p: string) => kit(p).replace(/^# .*\n+/, "").trim();

// I file li copia `npm run prebuild` in public/kit-windtre/
const FILE_PROGETTO: [string, string][] = [
  ["rubrica.md", "la rubrica: quattro domande, criteri, card sorting"],
  ["prezzo-vero.md", "dossier · chi cerca il prezzo vero"],
  ["preferisce-chiamare.md", "dossier · chi preferisce chiamare"],
  ["lavora-da-casa.md", "dossier · chi lavora da casa"],
  ["pagina-esempio.md", "un'offerta fibra inventata, se non hai tempo di preparare quella vera"],
];
const FILE_PROMPT: [string, string][] = [
  ["istruzioni-progetto.md", "le istruzioni del Progetto"],
  ["prompt-pagina.md", "prepara la pagina WindTre da testare"],
  ["prompt-persona.md", "fa parlare una persona"],
  ["prompt-moderatrice.md", "scrive la sintesi"],
  ["prompt-ricerca.md", "aggiunge voci da Reddit e dai forum (facoltativo)"],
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

function ElencoFile({ file }: { file: [string, string][] }) {
  return (
    <ul className={s.elenco}>
      {file.map(([nome, cosa]) => (
        <li key={nome}>
          <a href={asset(`/kit-windtre/${nome}`)} download>
            <code>{nome}</code>
          </a>
          : {cosa}
        </li>
      ))}
    </ul>
  );
}

export default function Tutorial() {
  const [promptPagina] = blocchi("claude-desktop/prompt-pagina.md");
  const [promptPersona] = blocchi("claude-desktop/prompt-persona.md");
  const [promptModeratrice] = blocchi("claude-desktop/prompt-moderatrice.md");
  const [promptRicerca] = blocchi("claude-desktop/prompt-ricerca.md");

  return (
    <div className={`${s.pagina} ${orbit.variable} ${inter.variable}`}>
      <a className={s.salta} href="#contenuto">
        Vai al contenuto
      </a>
      <header className={s.testata}>
        <img src={asset("/loghi/caterina.png")} alt="" width={48} height={48} />
        <p className={s.etichetta}>Caterina fa cose con AI</p>
        <a href={asset("/")}><span aria-hidden="true">← </span>Torna alla presentazione</a>
      </header>

      <main id="contenuto" className={s.contenuto}>
        <p className={s.etichetta}>Io e Caterina · Tutorial</p>
        <h1>Tre clienti WindTre sintetici giudicano una pagina</h1>
        <p className={s.intro}>
          Circa un&apos;ora con Claude Desktop, senza terminale. Le tre personas nascono da recensioni pubbliche di WindTre su Trustpilot. Tu fai da regista: apri una chat per
          persona e alla fine metti insieme le risposte.
        </p>
        <p className={s.avviso}>
          <strong>Prima di iniziare.</strong> Su Trustpilot il 68% delle recensioni WindTre ha una stella, e i dossier usano soprattutto quelle: le personas saranno più
          critiche della media. Ogni risultato è un&apos;ipotesi da verificare con persone vere.
        </p>

        <nav aria-labelledby="indice">
          <h2 id="indice" className={s.etichetta}>
            In questa pagina
          </h2>
          <ol className={s.indice}>
            <li>
              <a href="#kit">Scarica il kit</a>
            </li>
            <li>
              <a href="#progetto">Crea il Progetto</a>
            </li>
            <li>
              <a href="#pagina">Prepara la pagina da testare</a>
            </li>
            <li>
              <a href="#personas">Fai parlare le tre personas</a>
            </li>
            <li>
              <a href="#sintesi">Fai scrivere la sintesi</a>
            </li>
            <li>
              <a href="#leggere">Leggi il risultato</a>
            </li>
            <li>
              <a href="#ricerca">Facoltativo: aggiungi Reddit e i forum</a>
            </li>
          </ol>
        </nav>

        <section aria-labelledby="kit">
          <h2 id="kit">1 · Scarica il kit</h2>
          <p>
            Ti servono <LinkEsterno href="https://claude.com/download">Claude Desktop</LinkEsterno> e un account Claude con i Progetti.
          </p>
          <p className={s.scarica}>
            <a href={asset("/kit-windtre.zip")} download>
              Scarica il kit completo (ZIP, 10 file)
            </a>
          </p>
          <h3>Da caricare nel Progetto</h3>
          <ElencoFile file={FILE_PROGETTO} />
          <h3>Da copiare e incollare</h3>
          <ElencoFile file={FILE_PROMPT} />
          <p>
            Le citazioni dei dossier sono copiate parola per parola dalle <LinkEsterno href={TRUSTPILOT}>recensioni WindTre su Trustpilot</LinkEsterno> del 14/12/2026, senza
            nomi. Ognuna ha un codice, come <code>[P-03]</code>, la data e il link.
          </p>
        </section>

        <section aria-labelledby="progetto">
          <h2 id="progetto">2 · Crea il Progetto (10 minuti)</h2>
          <ol className={s.passi}>
            <li>In Claude Desktop apri Progetti e crea un progetto, per esempio «Personas WindTre».</li>
            <li>Nelle istruzioni del progetto incolla il testo qui sotto.</li>
            <li>
              Nei file del progetto carica <code>rubrica.md</code> e i tre dossier.
            </li>
          </ol>
          <Codice etichetta="Istruzioni del Progetto">{testo("claude-desktop/istruzioni-progetto.md")}</Codice>
        </section>

        <section aria-labelledby="pagina">
          <h2 id="pagina">3 · Prepara la pagina da testare (10 minuti)</h2>
          <ol className={s.passi}>
            <li>Su windtre.it apri la pagina dell&apos;offerta da testare, seleziona tutto il testo e copialo.</li>
            <li>Nel Progetto apri una chat «preparazione» e incolla il prompt qui sotto, con l&apos;indirizzo e il testo della pagina.</li>
            <li>
              Controlla che il testo sia identico all&apos;originale, poi salva il risultato come <code>pagina-windtre.md</code> e caricalo nei file del progetto.
            </li>
          </ol>
          <Codice etichetta="Prompt per la preparazione">{promptPagina}</Codice>
          <p>
            Poco tempo? Carica <code>pagina-esempio.md</code> al posto della pagina vera. Nel Progetto deve esserci un solo file che inizia con <code>pagina-</code>.
          </p>
        </section>

        <section aria-labelledby="personas">
          <h2 id="personas">4 · Fai parlare le tre personas (15 minuti)</h2>
          <ol className={s.passi}>
            <li>Apri una nuova chat nel Progetto e incolla il prompt qui sotto.</li>
            <li>
              Ripeti in altre due chat, cambiando il nome del dossier in <code>preferisce-chiamare.md</code> e <code>lavora-da-casa.md</code>.
            </li>
            <li>Le chat non si vedono tra loro: così ogni persona giudica da sola.</li>
          </ol>
          <Codice etichetta="Prompt per la persona">{promptPersona}</Codice>
        </section>

        <section aria-labelledby="sintesi">
          <h2 id="sintesi">5 · Fai scrivere la sintesi (10 minuti)</h2>
          <p>Apri una chat «moderatrice», incolla questo prompt e sotto le risposte delle tre personas.</p>
          <Codice etichetta="Prompt per la moderatrice">{promptModeratrice}</Codice>
        </section>

        <section aria-labelledby="leggere">
          <h2 id="leggere">6 · Leggi il risultato</h2>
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
              <strong>Controlla le prove.</strong> Apri due o tre codici citati e verifica che la frase dica davvero quello che la persona sostiene.
            </li>
            <li>
              <strong>Mai</strong> usare il risultato per decidere prezzi, accessibilità o il lancio del copy.
            </li>
          </ul>
        </section>

        <section aria-labelledby="ricerca">
          <h2 id="ricerca">7 · Facoltativo: aggiungi Reddit e i forum</h2>
          <p>
            Per avere voci meno arrabbiate di Trustpilot, fai cercare a Claude altri commenti. Serve la ricerca web attiva nella chat. Reddit e i forum a volte bloccano
            l&apos;accesso automatico: se una pagina non si apre, aprila tu nel browser e incolla il testo in chat.
          </p>
          <ol className={s.passi}>
            <li>Apri una chat «ricerca» nel Progetto e incolla il prompt, con il tema e il codice di partenza del dossier che vuoi arricchire.</li>
            <li>Apri i link di almeno tre frasi e controlla che siano scritte così.</li>
            <li>Aggiungi le frasi in fondo a «Le sue parole» del dossier e ricaricalo nel progetto.</li>
          </ol>
          <Codice etichetta="Prompt per la ricerca">{promptRicerca}</Codice>
          <table className={s.tabella}>
            <caption className="sr-only">Tema e codice di partenza per ogni dossier</caption>
            <thead>
              <tr>
                <th scope="col">Dossier</th>
                <th scope="col">Tema</th>
                <th scope="col">Codice di partenza</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Prezzo vero</td>
                <td>aumenti in bolletta, costi nascosti, vincoli e penali della fibra</td>
                <td>
                  <code>[P-17]</code>
                </td>
              </tr>
              <tr>
                <td>Preferisce chiamare</td>
                <td>assistenza al 159 e nei negozi</td>
                <td>
                  <code>[C-17]</code>
                </td>
              </tr>
              <tr>
                <td>Lavora da casa</td>
                <td>velocità reale della fibra, guasti e tempi del tecnico</td>
                <td>
                  <code>[L-15]</code>
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            Vuoi la versione completa, con le personas in parallelo e i risultati salvati in file? C&apos;è il{" "}
            <LinkEsterno href={`${REPO}/tree/main/kit`}>kit per Claude Code su GitHub</LinkEsterno>. Le fonti e i paper sono nell&apos;ultima slide della{" "}
            <a href={asset("/#13")}>presentazione</a>.
          </p>
        </section>
      </main>
    </div>
  );
}
