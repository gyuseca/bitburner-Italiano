# Localizzazione italiana di Bitburner

## Obiettivo

Preparare una versione giocabile in italiano mantenendo selezionabili sia l'inglese sia l'italiano. Tradurre i testi rivolti al giocatore, comprese le spiegazioni e l'help della console, senza modificare comandi, codice degli script o identificatori di gioco.

## Regole di traduzione

- Tradurre la prosa visibile al giocatore: tutorial, spiegazioni, messaggi, help e contenuti testuali dei file presenti nei server.
- Lasciare invariati i comandi digitati nel Terminale, la sintassi, i nomi delle API e degli identificatori, i nomi dei file e degli host, le voci della navigazione principale e i nomi di Augmentation.
- Conservare esattamente segnaposto, interpolazioni, markup, link e frammenti di codice.
- Tenere un glossario coerente per termini ricorrenti come `root access`, `Hacknet Node`, `hack`, `grow` e `weaken`; non tradurre i nomi dei comandi.
- Procedere per sezioni verificabili, non con sostituzioni globali di stringhe.

## Sistema attuale

- `Settings.Language` (`en` oppure `it`) controlla la lingua dei testi; è separato da `Settings.Locale`, che continua a occuparsi solo della formattazione dei numeri.
- La lingua viene salvata insieme alle impostazioni del gioco. `LanguageSelectionComplete` evita di riproporre la scelta dopo che il giocatore l'ha fatta.
- Il primo tutorial presenta una finestra bilingue per scegliere English o Italiano. La lingua si può cambiare anche da **Options → Interface**.
- `src/Localization/Localization.ts` contiene il catalogo inglese e quello italiano, la funzione `translate` e l'hook `useTranslation`. I componenti React che usano quest'ultimo si aggiornano quando cambia lingua.
- Le voci mancanti ricadono sull'inglese. Il tipo del catalogo italiano richiede una traduzione per tutte le chiavi, lasciando intenzionalmente in inglese solo l'avviso sul fallback.
- `src/utils/I18nUtils.ts` è una utility per la pluralizzazione, non un sistema generale di localizzazione; non sostituisce il catalogo.

## Stato

- **Completato:** selettore English/Italiano, persistenza della scelta e fallback inglese.
- **Completato:** tutorial interattivo tradotto, inclusi i pulsanti del tutorial; i nomi delle voci di navigazione e i comandi mostrati restano invariati.
- **Completato:** help generale e spiegazioni dettagliate di tutti i comandi del Terminale. Le etichette sono tradotte; sintassi, opzioni e righe di esempio restano invariate.
- **Completato:** descrizioni e voci principali delle pagine fazioni, inclusi inviti, requisiti, lavoro, donazioni, condivisione RAM e campagne. Nomi di fazioni, server, file e API restano invariati.
- **Completato:** otto messaggi narrativi leggibili e le relative etichette popup; i due messaggi cifrati restano invariati.
- **Completato:** le voci della navigazione principale restano in inglese. La schermata Stats di Character è localizzata, incluse etichette, riepiloghi, tooltip dei moltiplicatori e descrizione del BitNode corrente.
- **Completato:** schermata Augmentations, inclusi descrizioni ed effetti di tutte le Augmentation, avvisi d'installazione, pannelli NeuroFlux/Entropy, moltiplicatori del personaggio e sezione Source Files.
- **Completato:** descrizioni e tagline di tutti i 15 BitNode, testi dei Source-File, portale di selezione, opzioni avanzate e finestra BitFlume. Nomi propri, Augmentation, Source-File, API, programmi e identificatori restano invariati.
- **Completato:** narrazione finale del BitNode e dialogo mostrato dopo l'installazione delle Augmentation. Nomi, livelli, comandi e messaggi tecnici restano invariati.
- **Completato:** schermata Bladeburner, incluse schede, statistiche e tooltip, descrizioni di azioni/abilità/Black Ops, modali, help e messaggi della console. Nomi delle azioni e abilità, identificatori dei comandi, nomi propri e testi cifrati restano invariati.
- **Completato:** interfaccia dell'editor degli script e di Active Scripts, incluse opzioni e personalizzazione del tema, avvisi di salvataggio, paginazione, statistiche di produzione, script terminati ed etichette della pagina degli errori. Codice, nomi dei file, argomenti, API e log prodotti dagli script restano invariati.
- **Completato:** menu del Darknet, inclusi ricerca e selezione della prospettiva del labirinto. La rete, i server, i nomi host, i PID, i file, gli script slave e i log restano invariati.
- **Completato:** menu e opzioni di IPvGO, Infiltration, Sleeves, Gang, Stanek's Gift, Stock Market e impostazioni; localizzate anche le etichette dei selettori Corporation. Valori dinamici, nomi propri e identificatori restano invariati.
- **Completato:** schermata IPvGO, incluse schede, guida, ricerca subnet, stato, cronologia, punteggi, messaggi di gioco e tooltip. Tradotto anche il riepilogo dei progressi offline mostrato al rientro; valori, nomi di fazioni e API restano invariati.
- **Completato:** schermata Sleeves, incluse attività, statistiche e guadagni, descrizioni dinamiche, tooltip, FAQ e finestre per viaggio e Augmentation. Nomi di fazioni, aziende, città, azioni e valori restano invariati.
- **Da fare:** i 34 testi letterari `.lit`, gli altri contenuti leggibili distribuiti sui server, le stringhe rimanenti dell'interfaccia e la documentazione.
- La localizzazione del tutorial non implica che l'intera interfaccia o la documentazione siano già tradotte.

## Dove sono i testi

I testi non sono tutti raccolti in file di traduzione:

- La documentazione principale è in 67 file Markdown inglesi sotto `src/Documentation/doc/en/`. `src/Documentation/pages.ts` è generato automaticamente: non modificarlo a mano.
- L'help del Terminale è in gran parte in `src/Terminal/HelpText.ts` e nei file di comando sotto `src/Terminal/commands/`; descrizioni, esempi d'uso e sintassi sono spesso vicini nello stesso array.
- I messaggi di gioco sono stringhe costruite in `src/Message/MessageHelpers.tsx`; alcuni includono nomi di fazioni interpolati.
- I testi dei libri sono in JSX/TSX, soprattutto `src/Literature/Literatures.tsx`; gli script scopribili nei server sono invece codice e non vanno tradotti.
- Molte altre etichette e spiegazioni dell'interfaccia sono ancora stringhe hardcoded nei componenti TS/TSX.

Quindi Google Translate può velocizzare la bozza, ma non è sicuro passargli indiscriminatamente interi file sorgente. Prima si separano i segmenti di prosa da comandi, codice, nomi, link e segnaposto; poi si traduce la prosa in gruppi e si controlla che struttura e significato siano rimasti intatti.

## Uso della traduzione automatica

Google Translate o uno strumento equivalente può essere usato per produrre una **prima bozza** delle stringhe in prosa, specialmente per i documenti Markdown. Non va usato per tradurre o riscrivere file di codice interi: si estraggono solo i testi da tradurre, si mantengono separati comandi e segnaposto e si rivede ogni risultato nel contesto di gioco prima di inserirlo nel catalogo.

Non inviare mai salvataggi, credenziali, script dell'utente o altri dati privati a un servizio esterno. Per il testo pubblico del gioco, verificare comunque termini e condizioni del servizio scelto; nessuna API o credenziale di traduzione è stata aggiunta al progetto.

## Verifiche

Usare Node.js 24 o superiore e, dopo ogni gruppo di modifiche:

```sh
npm test -- --runInBand test/jest/Localization.test.ts
npm run typecheck
npm run lint:report
npm run build:dev
```

Il selettore iniziale e il passaggio al tutorial italiano sono stati verificati nel browser. Il server di sviluppo si avvia con `npm run start:dev` e resta attivo nel terminale; si visita l'indirizzo locale stampato da webpack.

La versione locale su `localhost` usa un archivio salvataggi del browser separato da quello del sito ufficiale o di Steam. Per trasferire una partita si esporta il salvataggio dalla versione d'origine e lo si importa in quella locale; prima di importare, fare una copia di sicurezza del salvataggio di destinazione.

## Registro delle modifiche

### 2026-12-24 — Fondamenta e tutorial

- Aggiunta la selezione iniziale della lingua English/Italiano prima del tutorial e il selettore **Options → Interface**.
- Aggiunti `Settings.Language`, la persistenza della scelta, il catalogo inglese/italiano, il fallback in inglese e l'aggiornamento reattivo dei componenti localizzati.
- Tradotto il testo del tutorial interattivo e i relativi pulsanti; mantenuti invariati nomi di menu, comandi, API e nomi propri.
- Aggiunti test per selezione dei cataloghi, fallback e aggiornamento della lingua.
- Verifiche completate: test della localizzazione, typecheck, lint e build di sviluppo.

### 2026-12-24 — Ricognizione delle sorgenti testuali

- Verificato che la documentazione Markdown è separata, mentre help, messaggi, letteratura e molte stringhe UI sono ancora hardcoded in TS/TSX.
- Stabilito il flusso per la traduzione automatica: estrarre solo prosa, usarla come bozza e verificare manualmente comandi, segnaposto, nomi propri e struttura prima di integrarla.

### 2026-12-24 — Prima voce dell'help del Terminale

- Localizzato in italiano l'help di `mkdir`, centralizzandone il testo nel catalogo EN/IT.
- Mantenuti invariati `mv`, `bar.txt`, `/foo/bar.txt`, `/foo`, `ls`, `cd` e `mkdir`.
- Aggiunto un test che controlla la traduzione, la conservazione degli esempi e il cambio lingua a runtime.
- Il tentativo di usare Google Translate si è fermato: l'endpoint ha risposto `429` e la pagina richiedeva una scelta sui cookie. Non è stato dato il consenso; questa prima traduzione è stata quindi preparata manualmente.

### 2026-12-24 — Help generale del Terminale

- Tradotto l'elenco generale mostrato dal comando `help` in italiano, mantenendo invariati nomi dei comandi, usage, opzioni e segnaposto (`PATTERN`, `FILE`).
- Usato Google Translate per le sole descrizioni, numerate per l'abbinamento; revisionate le formulazioni e reintegrate le descrizioni senza modificare la sintassi.
- Aggiunto un test per controllare la lingua dell'elenco e l'invarianza della sintassi di `grep` e `run`.

### 2026-12-24 — Help dettagliato, primo gruppo

- Tradotte in blocco le descrizioni di `alias`, `analyze`, `backdoor`, `buy`, `cat`, `cd`, `changelog`, `check`, `clear`, `cls`, `connect`, `cp`, `download` e `upload`.
- Mantenuti intatti usage, opzioni, nomi dei comandi, esempi e riferimenti API.
- Aggiunta una mappa delle sole righe descrittive per riutilizzare i testi inglesi originali senza duplicare gli array dei comandi.
- Aggiunti test per la traduzione delle descrizioni e la conservazione di usage ed esempi.

### 2026-12-24 — Help dettagliato, completamento in blocco

- Tradotte le descrizioni rimanenti del Terminale, inclusi i comandi `expr`, `free`, `grep`, `run`, `scan-analyze`, `scp`, `rm`, `wget` e gli editor `nano`/`vim`.
- Localizzati anche i messaggi di errore del comando `help`.
- Tradotte le etichette descrittive degli esempi di download, lasciando intatti i comandi mostrati.
- Tradotta anche l'etichetta `Usage:` in `Uso:`, senza modificare la sintassi che segue.
- Protetti nomi dei comandi, opzioni, segnaposto, file di esempio e riferimenti API; nessun codice è stato tradotto.
- Verificati test mirati, typecheck, lint e build di sviluppo.

### 2026-12-24 — Augmentation, messaggi e schermate

- Aggiunte traduzioni separate dalle definizioni di gioco per le 137 descrizioni statiche delle Augmentation e per la descrizione dell'Unstable Circadian Modulator. Nomi, prezzi, requisiti, moltiplicatori e meccaniche restano invariati.
- Localizzati gli effetti generati automaticamente e i testi manuali delle statistiche; numeri, percentuali, nomi dei programmi e API (`hack()`, `grow()`, `weaken()`) sono mantenuti.
- Collegate le descrizioni e gli effetti tradotti alle schermate di acquisto, Augmentation installate/acquistate, fazioni e Grafting.
- Tradotti gli otto messaggi narrativi leggibili e le etichette del relativo popup. I messaggi cifrati restano intenzionalmente invariati; filename, firme, nomi delle fazioni, hostname e trigger non sono modificati.
- Le bozze delle descrizioni e dei messaggi sono state ottenute traducendo solo segmenti testuali estratti in batch, non file sorgente completi. Le bozze sono state riviste prima dell'integrazione per ripristinare identificatori e nomi propri che il traduttore automatico aveva alterato.
- Aggiunti test mirati per i testi delle Augmentation, la conservazione dei comandi e nomi propri, la visualizzazione dei messaggi e il fallback inglese.
- Verificati i test mirati, il typecheck, ESLint sui file modificati, la build di sviluppo e la copertura di tutte le descrizioni statiche.
- Restano da localizzare le altre schermate e stringhe hardcoded dell'interfaccia; la documentazione è ancora rimandata.

### 2026-12-24 — Revisione rapida delle traduzioni

- Accorciate le etichette dei pulsanti nel menu fazioni: `Buy` diventa **Compra** e `Owned` diventa **Preso**, per evitare che escano dai pulsanti.
- Corretto il riferimento alla fazione: il messaggio ora usa il nome ufficiale **BitRunners**, non una traduzione letterale.
- Aggiunto un pannello temporaneo di debug, evidenziato in rosso e giallo, con selettori rapidi e scorciatoie `Ctrl+Alt+E` (inglese) e `Ctrl+Alt+I` (italiano). Il codice è isolato in `LocalizationDebug.tsx` e montato una sola volta in `GameRoot.tsx` per facilitarne la rimozione.
- Le scorciatoie non si attivano quando il focus è in un campo di testo e rispettano il layout fisico dei tasti.

### 2026-12-24 — Inviti alle fazioni e verifica dei messaggi

- Tradotti tutti i testi della finestra d'invito alle fazioni, inclusi avviso sui nemici e pulsanti; i nomi delle fazioni restano invariati.
- Verificato che tutti gli otto messaggi narrativi leggibili (`j0.msg`–`j4.msg` e i tre messaggi di prova delle fazioni) hanno una traduzione italiana. I due messaggi cifrati restano invariati.
- Aggiunti test per il contenuto e la firma di `j3.msg`, le etichette del popup dei messaggi e i testi della finestra d'invito.

### 2026-12-24 — Pagine e descrizioni delle fazioni

- Tradotte le descrizioni e le voci di rumor delle fazioni, mantenendo inalterati i nomi propri e le scritte cifrate/ASCII.
- Completata la revisione dei menu e tooltip delle fazioni: elenco, inviti, requisiti d'accesso, dettagli, lavori, donazioni, condivisione RAM, reputazione/favore e campagne.
- Localizzati anche i popup dinamici di acquisto delle Augmentation, creazione gang e acquisto/potenziamento degli Sleeve della Church of the Machine God.
- I requisiti dinamici continuano a usare i valori originali: nomi di server, aziende, città, file, BitNode, Source-File e statistiche non vengono alterati.
- Restano da tradurre i testi letterari `.lit` e altri contenuti leggibili distribuiti sui server; codice, comandi, API e identificatori sono esclusi.

### 2026-12-24 — BitNode e menu Character

- Tradotte la narrazione mostrata dopo la distruzione di un BitNode, le istruzioni del Bitverse e la finestra con le guide consigliate. Log, righe di codice e nomi propri restano invariati.
- Tradotto il messaggio di risveglio dopo l'installazione delle Augmentation e il relativo avviso quando non ce ne sono da installare; i nomi e i livelli installati non vengono modificati.
- Lasciati in inglese i nomi delle voci della navigazione principale.
- Localizzate le etichette della schermata Stats, le sorgenti di denaro, le statistiche, i moltiplicatori e i tooltip, inclusi i moltiplicatori dei BitNode.
- Lasciati invariati nomi di città, aziende, fazioni, Augmentation, BitNode, server e API.
- Aggiunti test per la traduzione dei menu, del finale BitNode e del messaggio post-installazione, verificando che gli identificatori tecnici restino intatti.

### 2026-12-24 — Completamento Augmentations e BitNode

- Completate le stringhe ancora in inglese nella schermata Augmentations, nei tooltip, nella conferma d'installazione e nei pannelli NeuroFlux Governor ed Entropy.
- Localizzati i nomi dei moltiplicatori mostrati accanto alle Augmentation e i testi della sezione Source Files.
- Tradotte le descrizioni e le tagline di tutti i 15 BitNode; la traduzione viene mostrata sia nel portale di selezione sia nella schermata Stats.
- Localizzati BitFlume e le opzioni avanzate del portale, mantenendo invariati nomi dei BitNode, delle fazioni, delle Augmentation e dei Source-File, oltre a API e programmi.
- Aggiunti controlli di copertura per tutte le descrizioni/effetti delle Augmentation e per i frammenti testuali dei BitNode; i nomi tecnici esclusi sono verificati esplicitamente.
- Verificati test di localizzazione, typecheck, lint mirato, formattazione e build di sviluppo.

### 2026-12-24 — Schermata Bladeburner

- Localizzate le schede, statistiche, tooltip, istruzioni, controlli, modali e schermata cinematografica Bladeburner.
- Tradotte tutte le descrizioni di Contratti, Operazioni, azioni generali, abilità e 21 Black Ops; nomi e identificatori restano invariati.
- Localizzati i testi dell'help e gli output statici/dinamici più comuni della console, conservando timestamp, nomi di città e nomi delle azioni.
- Aggiunti test di copertura per il catalogo delle azioni e per la conservazione dei messaggi cifrati di Centurion/Vindictus.

### 2026-12-24 — Editor degli script e Active Scripts

- Tradotte le etichette dell'editor, le opzioni, il personalizzatore del tema, i tooltip RAM, gli avvisi di salvataggio e gli errori di editor più comuni.
- Localizzate le schede Active, Recently Killed e Recent Errors, le statistiche di produzione, la paginazione, i dettagli degli script e i controlli degli errori.
- Conservati codice, nomi file e server, argomenti, API NS, output dei log e identificatori usati dal programma.
- Aggiunti test per traduzioni statiche e valori dinamici, verificando che comandi e nomi file restino invariati.

### 2026-12-24 — Menu del Darknet

- Tradotte le etichette di ricerca, il collegamento alla documentazione e le opzioni del menu di prospettiva del labirinto.
- Lasciati invariati rete, server, nomi host, PID, file, script slave e log.
- Aggiunto un test per i menu in italiano e inglese e per la conservazione dei nomi dei server.

### 2026-12-24 — Sottomenu rimanenti

- Tradotti i menu delle impostazioni, di IPvGO, Infiltration, Sleeves, Gang, Stanek's Gift e Stock Market.
- Localizzati i pulsanti dei selettori azienda/server e i controlli standard dei prompt; le scelte dinamiche provenienti da script restano invariate.
- Tradotte le opzioni delle industrie Corporation senza cambiare i valori usati dal gioco; città, fazioni, server, aziende, nomi di script e identificatori restano invariati.
- Aggiunti test sulle voci dei sottomenu e sulla conservazione dei nomi propri e delle API.

### 2026-12-24 — Schermata IPvGO e riepilogo offline

- Completate le traduzioni delle schede IPvGO, della guida e delle schermate di ricerca, stato, cronologia e punteggio; localizzati anche controlli, messaggi di gioco e tooltip.
- Tradotto il riepilogo mostrato al rientro dopo un periodo offline, mantenendo invariati durata e valori di denaro, hash e reputazione.
- Aggiunti test per le stringhe IPvGO, i valori dinamici e il riepilogo offline.
- Verificati test di localizzazione, typecheck, lint e build di sviluppo.

### 2026-12-25 — Schermata Sleeves

- Localizzate la pagina Sleeves e le attività selezionabili, incluse le descrizioni del lavoro e i valori dinamici.
- Tradotti statistiche, guadagni, tooltip, FAQ e finestre per viaggio e gestione delle Augmentation.
- Mantenuti invariati nomi propri, identificatori delle attività e valori numerici.
- Verificati 27 test di localizzazione, typecheck, lint mirato e build di sviluppo.
