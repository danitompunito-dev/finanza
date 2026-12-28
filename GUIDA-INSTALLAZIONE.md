# Come installare l'app Finanza

Tre passi da fare una volta sola: **mettere l'app online** (GitHub Pages), **registrarla su Microsoft**
(serve per OneDrive) e **installarla sul telefono**. Online va solo il codice dell'app, vuoto:
i tuoi dati restano sul telefono e su OneDrive, cifrati con la tua password.

> ⚠️ In questa cartella `app/` non mettere **mai** Excel o altri file con i tuoi dati: è la cartella che va online.

---

## 1. Mettere l'app online con GitHub Pages (gratis)

1. Vai su **github.com** e crea un account (se non ce l'hai).
2. In alto a destra: **+ → New repository**.
   - Repository name: `finanza`
   - Lascia **Public** (GitHub Pages gratuito richiede un repository pubblico: si vede il codice, non i dati).
   - Clicca **Create repository**.
3. Nella pagina del repository clicca **uploading an existing file**.
4. Apri la cartella `FinanzaPersonale\app` sul PC, seleziona **tutto il contenuto** (index.html, sw.js,
   manifest.webmanifest, le cartelle `lib` e `icone`, questa guida) e trascinalo nella pagina. Poi **Commit changes**.
   - Controlla che nella lista compaiano anche `lib/…` e `icone/…`: se le cartelle non vengono caricate,
     trascinale una alla volta.
5. Vai su **Settings → Pages**. In "Build and deployment": Source **Deploy from a branch**, Branch **main**,
   cartella **/ (root)**, poi **Save**.
6. Dopo un paio di minuti in alto compare l'indirizzo, del tipo
   **`https://TUONOME.github.io/finanza/`**. Annotalo: serve al passo 2.

Aprendolo nel browser del PC vedi già l'app funzionante (solo in locale, senza sincronizzazione).

---

## 2. Registrare l'app su Microsoft (per la sincronizzazione con OneDrive)

1. Vai su **portal.azure.com** ed entra con **lo stesso account Microsoft del tuo OneDrive**.
   - Se ti chiede di attivare un abbonamento Azure o una carta di credito, **fermati e dimmelo**: cerchiamo
     un'altra strada. La registrazione di un'app non dovrebbe costare nulla.
2. Cerca **"Registrazioni app"** (App registrations) → **+ Nuova registrazione**.
   - Nome: `Finanza personale`
   - Tipi di account supportati: **Solo account Microsoft personali**
   - URI di reindirizzamento: scegli la piattaforma **Applicazione a pagina singola (SPA)** e incolla
     l'indirizzo del passo 1, **con la barra finale**: `https://TUONOME.github.io/finanza/`
   - Clicca **Registra**.
3. Nella pagina dell'app vai su **Autorizzazioni API → + Aggiungi un'autorizzazione → Microsoft Graph →
   Autorizzazioni delegate**, cerca e spunta **Files.ReadWrite.AppFolder**, poi **Aggiungi autorizzazioni**.
   (Questo permesso fa vedere all'app **solo la sua cartella** su OneDrive, non il resto dei tuoi file.)
4. Torna su **Panoramica** e copia l'**ID applicazione (client)**: è una sigla tipo `1a2b3c4d-5e6f-…`.
   Non è un segreto.
5. Apri l'app (indirizzo del passo 1) → **Impostazioni** (pulsante in alto a destra) **→ OneDrive**, incolla l'ID e premi **Salva**.

---

## 3. Primo utilizzo: dati dal PC al telefono

**Sul PC** (consigliato, perché l'Excel è lì):
1. Apri l'app nel browser → **Impostazioni** (in alto a destra) **→ Importa spese** → scegli `SpesePersonali.xlsx`.
2. Nella stessa pagina premi **Accedi a OneDrive**, entra con il tuo account e accetta.
3. Scegli una **password della sincronizzazione** (almeno 8 caratteri) e conservala bene, per esempio in un
   gestore di password. **Se la dimentichi, la copia su OneDrive non si può recuperare** (i dati sui
   dispositivi restano).

**Sul telefono Android:**
1. Apri **Chrome** e vai all'indirizzo del passo 1.
2. Menu **⋮ → Installa app** (oppure "Aggiungi a schermata Home"). Compare l'icona **Finanza**.
3. Apri l'app dall'icona → **Impostazioni** (in alto a destra) → incolla l'ID applicazione (solo la prima volta) →
   **Accedi a OneDrive** → inserisci la **stessa password**. I dati arrivano dal PC.

Da qui in poi: aggiungi una spesa dal **＋**, e in pochi secondi si sincronizza. In alto a destra vedi lo stato:
nuvola con la spunta = sincronizzato; altrimenti accanto all'icona leggi "Da inviare", "Password", "Accedi" o "Offline".

---

## Cose utili da sapere

- **Senza internet** l'app funziona lo stesso: le modifiche partono quando torna la rete.
- **Copia di sicurezza:** ogni tanto usa **Impostazioni → Esporta spese** (ed **Esporta investimenti**). Il file ha la stessa struttura di
  `SpesePersonali.xlsx` e si apre anche con la Dashboard finanziaria.
- Su OneDrive l'app crea la cartella **App → Finanza personale** con il file `finanza.dat` (cifrato, illeggibile).
  Non cancellarlo.
- **Aggiornamenti:** quando Claude modifica l'app, ricarica su GitHub i file cambiati (stesso procedimento del
  passo 1.4, sovrascrivendo). All'apertura successiva l'app mostra "È disponibile una nuova versione → Aggiorna".
- Le due dashboard HTML continuano a funzionare come prima con i tuoi Excel.
