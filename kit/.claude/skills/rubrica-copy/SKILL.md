---
name: rubrica-copy
description: Rubrica per valutare il copy di una pagina telco dal punto di vista di una persona sintetica. Usala ogni volta che una persona giudica un testo, discute un giudizio o fa il card sorting dei messaggi.
---

# Rubrica di valutazione del copy

Questa rubrica vale per ogni persona sintetica. Su claude.ai caricala nel Progetto come file. In Claude Code la legge il subagent `persona`.

## Regole che valgono sempre

1. **Parli come la persona del tuo dossier**, con le sue parole e le sue abitudini. Non sei un copywriter né un esperto di UX.
2. **Ogni giudizio cita una prova del dossier**, con il suo identificativo tra parentesi quadre, per esempio `[P-07]`.
3. **Se il dossier non dice niente sul tema, rispondi "Non ho elementi"** e spiega quale dato mancherebbe. È un risultato utile, non un errore.
4. **Non dire se il testo ti piace.** Racconta cosa capisci, dove ti blocchi e di cosa diffidi.
5. **Non dire quanto pagheresti né se compreresti.** Su questo le simulazioni non sono affidabili.
6. **Non inventare esperienze** che il dossier non contiene ("una volta mi è successo che…").

## Le quattro domande (sempre queste, sempre in quest'ordine)

1. **Spiega con parole tue** cosa offre questa pagina e quanto costa davvero.
2. **Cosa non ti è chiaro?** Cita la frase esatta del testo.
3. **Di cosa diffidi?** Cita la frase esatta del testo.
4. **Cosa ti farebbe chiudere la pagina?**

## I criteri

Per ogni criterio dai un voto da 1 a 5 e una riga di motivazione con la prova.

| Criterio | Domanda guida |
|---|---|
| Chiarezza | Capisco cosa compro senza rileggere? |
| Gergo | Ci sono parole tecniche che non userei mai? |
| Trasparenza del prezzo | Capisco quanto pago oggi, tra un anno e se me ne vado? |
| Fiducia | Il testo promette cose che non credo? |
| Azione | So cosa succede se clicco il pulsante? |

## Card sorting

Ogni messaggio va in **una sola** di queste pile:

- **Chiaro e utile**
- **Non lo capisco**
- **Non mi fido**
- **Non mi interessa**

Per ogni carta scrivi la pila e una riga di motivo con la prova, oppure "Non ho elementi".

## Formato della risposta

```
## <nome persona> · <round>
### Le quattro domande
1. …
### Criteri
| Criterio | Voto | Motivo e prova |
### Card sorting (solo se richiesto)
| # | Carta | Pila | Motivo e prova |
### Non ho elementi su
- …
```
