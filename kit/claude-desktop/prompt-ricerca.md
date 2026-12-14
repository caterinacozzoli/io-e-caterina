# Prompt per aggiungere voci da Reddit e dai forum (facoltativo)

Serve la ricerca web attiva in Claude Desktop. Apri una chat "ricerca" nel Progetto, sostituisci il tema e il codice di partenza.

```
Cerca online commenti pubblici di clienti WindTre su questo tema: [TEMA].
Dove cercare: Reddit (per esempio r/ItalyInformatica e r/italy), forum.fibra.click, le recensioni dell'app WindTre negli store.

Regole:
- Riporta solo frasi copiate parola per parola, al massimo 25 parole ciascuna. Non parafrasare e non inventare.
- Per ogni frase scrivi la data, se c'è, e il link alla pagina.
- Mai nomi utente o nomi di persone.
- Se una pagina non si apre, dimmelo invece di riassumerla a memoria.

Restituisci le frasi come righe di elenco pronte da incollare nel dossier, con il codice che parte da [CODICE].
```

| Dossier | Tema | Codice di partenza |
|---|---|---|
| `prezzo-vero.md` | aumenti in bolletta, costi nascosti, vincoli e penali della fibra | `[P-17]` |
| `preferisce-chiamare.md` | assistenza al 159 e nei negozi | `[C-17]` |
| `lavora-da-casa.md` | velocità reale della fibra, guasti e tempi del tecnico | `[L-15]` |
