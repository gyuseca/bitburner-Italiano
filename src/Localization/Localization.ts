import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { EventEmitter } from "../utils/EventEmitter";

const englishCatalog = {
  "settings.language": "Language",
  "settings.languageFallback": "Text without an Italian translation is shown in English.",
  "terminal.mkdir.help":
    `Bitburner has a "flat" filesystem where directories do not really exist. They are simply part of the file path.\n\n` +
    "Unlike with real-world CLI commands, you do not need to create a directory before working with files at that path.\n" +
    "For example: `mv bar.txt /foo/bar.txt` will move `bar.txt` to `/foo/bar.txt`.\n" +
    "In other environments, you would need to create the `/foo` directory first, but you do not need to do that in Bitburner.\n\n" +
    "Some commands, such as ls and cd, display and handle directories only for convenience.\n" +
    "For example, ls groups files by their paths to avoid cluttering the output.\n\n" +
    "The mkdir command exists only to display this help message; it does not do anything.",
  "terminal.help.overview": [
    "Type 'help name' to learn more about the command ",
    " ",
    '    alias [-g] [name="value"]        Create or display Terminal aliases',
    "    analyze                          Get information about the current machine ",
    "    backdoor                         Install a backdoor on the current machine ",
    "    buy [-l/-a/program]              Purchase a program through the Dark Web",
    "    cat [file]                       Display the contents of a file",
    "    cd [dir]                         Change to a new directory",
    "    changelog                        Display changelog",
    "    check [script] [args...]         Print a script's logs to Terminal",
    "    clear                            Clear all text on the terminal ",
    "    cls                              See 'clear' command ",
    "    connect [hostname]               Connects to a remote server",
    "    cp [src] [dest]                  Copy a file",
    "    download [script/text file]      Downloads scripts or text files to your computer",
    "    upload [dir]                     Upload scripts or text files from your computer",
    "    expr [math expression]           Evaluate a mathematical expression",
    "    free                             Check the machine's memory (RAM) usage",
    "    grep [opts]... pattern [file]... Search for PATTERN (string/regular expression) in each FILE and print results to terminal",
    "         [-O] [target file]",
    "    grow                             Spoof money in a servers bank account, increasing the amount available.",
    "    hack                             Hack the current machine",
    "    help [command]                   Display this help text, or the help text for a command",
    "    history [-c]                     Display the terminal history",
    "    home                             Connect to home computer",
    "    hostname                         Displays the hostname of the machine",
    "    ipaddr                           Displays the IP address of the machine",
    "    kill [script/pid] [args...]      Stops the specified script on the current server ",
    "    killall                          Stops all running scripts on the current machine",
    "    ls [dir] [-l] [-h] [-g pattern]  Displays all files on the machine",
    "    lscpu                            Displays the number of CPU cores on the machine",
    "    mem [script] [-t n]              Displays the amount of RAM required to run the script",
    "    mkdir                            Does nothing. Read its help text for more information.",
    "    mv [src] [dest]                  Move/rename a text or script file",
    "    nano [files...]                  Text editor - Open up and edit one or more scripts or text files",
    "    ps                               Display all scripts that are currently running",
    "    rm [OPTIONS]... [FILE]...        Delete a file from the server",
    "    run [script] [-t n] [--tail]     Run a program, a script, or a coding contract",
    "        [--ram-override n]",
    "        [--temporary] [args...]",
    "    scan                             Prints all immediately-available network connections",
    "    scan-analyze [d] [-a]            Prints info for all servers up to d nodes away",
    "    scp [files...] [server]          Copies scripts, text files, or .lit files to a destination server",
    "    sudov                            Shows whether you have root access on this computer",
    "    tail [script/pid] [args...]      Displays dynamic logs for the specified script",
    "    top                              Displays all running scripts and their RAM usage",
    "    unalias [alias name]             Deletes the specified alias",
    "    vim [files...]                   Text editor - Open up and edit one or more scripts or text files in vim mode",
    "    weaken                           Reduce the security of the current machine",
    "    wget [url] [target file]         Retrieves code/text from a web server",
    " ",
  ].join("\n"),
  "terminal.help.error.usage": "Incorrect usage of help command. Usage: help",
  "terminal.help.error.missing": "No help topics match '{command}'",
  "tutorial.previous": "Previous",
  "tutorial.next": "Next",
  "tutorial.exit": "Exit Tutorial",
  "tutorial.finish": "Finish Tutorial",
  "tutorial.header": "Tutorial",
  "tutorial.start.welcome": "Welcome to Bitburner, a cyberpunk-themed incremental RPG!",
  "tutorial.start.setting": "The game takes place in a dark, dystopian future... The year is 2077...",
  "tutorial.start.basics": "This tutorial will show you the basics of the game. You may skip the tutorial at any time.",
  "tutorial.start.replay": "You can replay this tutorial by opening Options and choosing 'Repeat Tutorial'.",
  "tutorial.start.collapse": "You can also collapse this panel to temporarily hide this tutorial.",
  "tutorial.stats.go": "Let's start by heading to the Stats page. Click",
  "tutorial.stats.menu": "on the main navigation menu (left-hand side of the screen)",
  "tutorial.stats.description":
    "shows a lot of important information about your progress, such as your skills, money, and bonuses.",
  "tutorial.terminal.go": "Let's head to your computer's terminal by clicking",
  "tutorial.terminal.menu": "on the main navigation menu.",
  "tutorial.terminal.description":
    "is used to interface with your home computer as well as all of the other machines around the world.",
  "tutorial.terminal.help.prompt": "Let's try it out. Start by entering",
  "tutorial.terminal.help.enter": "(Don't forget to press Enter after typing the command)",
  "tutorial.terminal.ls.description":
    "displays a list of all available Terminal commands, how to use them, and a description of what they do. Let's try another command. Enter",
  "tutorial.terminal.ls.shortFor": '( "ls" is short for "list" )',
  "tutorial.terminal.scan.description":
    "is a basic command that lists the files on the computer. Right now, it shows that you have a program called NUKE.exe on your computer. We'll get to what this does later. Using your home computer's terminal, you can connect to other machines throughout the world. Let's do that now by first entering",
  "tutorial.terminal.scanAnalyze.description":
    "shows all available network connections. In other words, it displays a list of all servers that can be connected to from your current machine. A server is identified by its hostname.",
  "tutorial.terminal.scanAnalyze.choose":
    "That's great and all, but there's so many servers. Which one should you go to?",
  "tutorial.terminal.scanAnalyze.prompt":
    "gives some more detailed information about servers on the network. Try it now!",
  "tutorial.terminal.scanAnalyze2.description":
    "shows more detailed information about each server that you can connect to (servers that are a distance of one node away). It is also possible to run scan-analyze with a higher depth. Let's try a depth of two with the following command:",
  "tutorial.terminal.connect.description":
    "Now you can see information about all servers that are up to two nodes away, as well as figure out how to navigate to those servers through the network. You can only connect to a server that is one node away. To connect to a machine, use",
  "tutorial.terminal.connect.results": "From the results of",
  "tutorial.terminal.connect.n00dles":
    "we can see that the n00dles server is only one node away. Let's connect to it now using:",
  "tutorial.terminal.analyze.connected":
    "You are now connected to another machine! What can you do now? You can hack it!",
  "tutorial.terminal.analyze.money":
    "In the year 2077, currency has become digital and decentralized. People and corporations store their money on servers and computers. Using your hacking abilities, you can hack servers to steal money and gain experience.",
  "tutorial.terminal.analyze.diagnostics": "Before you try to hack a server, you should run diagnostics using",
  "tutorial.terminal.nuke.when": "When",
  "tutorial.terminal.nuke.done": "finishes running, it will show useful information about hacking the server.",
  "tutorial.terminal.nuke.root":
    "For this server, the required hacking skill is only 1, which means you can hack it right now. However, in order to hack a server you must first gain root access. The NUKE.exe program that we saw earlier on your home computer is a virus that will grant you root access to a machine if there are enough open ports.",
  "tutorial.terminal.nuke.ports":
    "shows that there do not need to be any open ports on this machine for the NUKE virus to work, so go ahead and run the virus using",
  "tutorial.terminal.manualHack.root": "You now have root access! You can hack the server using",
  "tutorial.terminal.manualHack.try": "Try doing that now.",
  "tutorial.terminal.mechanics.attempt":
    "You are now attempting to hack the server. Performing a hack takes time and only has a certain percentage chance of success. This time and success chance is determined by a variety of factors, including your hacking skill and the server's security level.",
  "tutorial.terminal.mechanics.success":
    "If your attempt to hack the server is successful, you will steal a certain percentage of the server's total money. This percentage is affected by your hacking skill and the server's security level.",
  "tutorial.terminal.mechanics.deplete":
    "The amount of money on a server is not limitless. So, if you constantly hack a server and deplete its money, then you will encounter diminishing returns in your hacking. You will need to use",
  "tutorial.terminal.mechanics.grow": "which tricks the company into adding money to their server and",
  "tutorial.terminal.mechanics.weaken": "which increases the speed of hack and grow.",
  "tutorial.terminal.home.fromServer": "From any server you can get back home using",
  "tutorial.terminal.home.back": "Let's head home before creating our first script!",
  "tutorial.terminal.nano.intro":
    "Hacking is the core mechanic of the game and is necessary for progressing. However, you don't want to be hacking manually the entire time. You can automate your hacking by writing scripts!",
  "tutorial.terminal.nano.create": "To create a new script or edit an existing one, you can use",
  "tutorial.terminal.nano.extensions":
    "Scripts must end with a script extension (.js, .jsx, .ts, .tsx). Let's make a script now by entering",
  "tutorial.scriptEditor.intro":
    "This is the script editor. You can use it to program your scripts. Click this text to copy it and paste it into the text editor:",
  "tutorial.scriptEditor.explain":
    "For anyone with basic programming experience, this code should be straightforward. This script will continuously hack the n00dles server.",
  "tutorial.scriptEditor.search":
    "Use the search tool at the bottom to find and have a quick glance at documentation of any NS APIs.",
  "tutorial.scriptEditor.api": "To access",
  "tutorial.scriptEditor.apiLink": "press the link at the bottom.",
  "tutorial.scriptEditor.save": "To save and close the script editor, press the button at the bottom.",
  "tutorial.terminal.free.intro":
    "Now we'll run the script. Scripts require a certain amount of RAM to run, and can be run on any machine which you have root access to. Different servers have different amounts of RAM. You can also purchase more RAM for your home server.",
  "tutorial.terminal.free.prompt": "To check how much RAM is available on this machine, enter",
  "tutorial.terminal.run.intro":
    "We have 8GB of free RAM on this machine, which is enough to run our script. Let's run our script using",
  "tutorial.terminal.active.running":
    "Your script is now running! It will continuously run in the background and will automatically stop if the code ever completes (the n00dles.js script will never complete because it runs an infinite loop).",
  "tutorial.terminal.active.earn":
    "These scripts can passively earn you income and hacking experience. Your scripts will also earn money and experience while you are offline, although at a slightly slower rate.",
  "tutorial.terminal.active.stats": "Let's check out some statistics for our running scripts by clicking",
  "tutorial.activeScripts.info":
    "This page displays information about all of your scripts that are running across every server. You can use this to gauge how well your scripts are doing.",
  "tutorial.activeScripts.home": "Click on Home to see the scripts running on it.",
  "tutorial.activeScripts.script": "Then click on n00dles.js to see the scripts information.",
  "tutorial.activeScripts.terminal": "Let's go back to",
  "tutorial.terminal.tail.intro":
    "One last thing about scripts, each active script contains logs that detail what it's doing. We can check these logs using the tail command. Do that now for the script we just ran by typing",
  "tutorial.terminal.tail.outcome":
    "The log for this script won't show much right now (it might show nothing at all) because it just started running...but check back again in a few minutes!",
  "tutorial.terminal.tail.docs": "This covers the basics of hacking. To learn more about writing scripts, select",
  "tutorial.terminal.tail.docsMenu": "in the main navigation menu to look at the documentation.",
  "tutorial.terminal.tail.continue": "For now, let's move on to something else!",
  "tutorial.hacknet.earn":
    "Hacking is not the only way to earn money. One other way to passively earn money is by purchasing and upgrading Hacknet Nodes. Let's go to",
  "tutorial.hacknet.menu": "through the main navigation menu now.",
  "tutorial.hacknet.purchase":
    "Here you can purchase new Hacknet Nodes and upgrade your existing ones. Let's purchase a new one now.",
  "tutorial.hacknet.purchased":
    "You just purchased a Hacknet Node! This Hacknet Node will passively earn you money over time, both online and offline. When you get enough money, you can upgrade your newly-purchased Hacknet Node below.",
  "tutorial.hacknet.world": "Let's go to",
  "tutorial.world.description":
    "This page lists all of the different locations you can currently travel to. Each location has something that you can do. There's a lot of content out in the world, make sure you explore and discover!",
  "tutorial.world.last": "Lastly, click on",
  "tutorial.documentation.intro":
    "This page contains a lot of different documentation about the game's contents and mechanics. I know it's a lot, but I highly suggest you read (or at least skim) through this before you start playing. Some pages are inaccessible at the start and will be unlocked later.",
  "tutorial.documentation.links":
    "If you click a link in these pages while holding Ctrl key (Control key on Mac keyboard), it will be opened in a new tab. If you play the Steam version, that link will be opened in your default browser.",
  "tutorial.documentation.suggest": "You should at least check these pages:",
  "tutorial.documentation.beginner": "A guide for new players that takes you through most of the early game.",
  "tutorial.documentation.api": "Reference material for all NS APIs.",
  "tutorial.documentation.faq": "Answers to questions often asked by new players.",
  "tutorial.documentation.best":
    "This documentation page is the best place to get up-to-date information, especially when you get stuck. If you have a question and cannot find the answer here, please ask us on Discord.",
  "tutorial.documentation.outdated": "The documentation at readthedocs is outdated and unmaintained. Do not use them!",
  "tutorial.documentation.end": "That's the end of the tutorial. Hope you enjoy the game!",
  "tutorial.link.beginner": "Beginner's guide",
  "tutorial.link.nsApi": "NS API documentation",
} as const;

type TranslationKey = keyof typeof englishCatalog;
type ItalianTranslationKey = Exclude<TranslationKey, "settings.languageFallback">;

const italianCatalog: Record<ItalianTranslationKey, string> = {
  "settings.language": "Lingua",
  "terminal.mkdir.help":
    `Bitburner usa un file system "piatto": le directory non esistono realmente, ma fanno semplicemente parte del percorso dei file.\n\n` +
    "A differenza dei comandi CLI del mondo reale, non è necessario creare una directory prima di lavorare con i file in quel percorso.\n" +
    "Per esempio: `mv bar.txt /foo/bar.txt` sposta `bar.txt` in `/foo/bar.txt`.\n" +
    "In altri ambienti dovresti prima creare la directory `/foo`, ma in Bitburner non è necessario.\n\n" +
    "Alcuni comandi, come ls e cd, mostrano e gestiscono le directory solo per comodità.\n" +
    "Per esempio, ls raggruppa i file in base al loro percorso per evitare che l'output sia troppo affollato.\n\n" +
    "Il comando mkdir esiste solo per mostrare questo messaggio di aiuto: non esegue alcuna operazione.",
  "terminal.help.overview": [
    "Digita 'help name' per saperne di più sul comando ",
    " ",
    '    alias [-g] [name="value"]        Crea o visualizza gli alias del Terminale',
    "    analyze                          Ottieni informazioni sulla macchina corrente ",
    "    backdoor                         Installa una backdoor sulla macchina corrente ",
    "    buy [-l/-a/program]              Acquista un programma tramite il Dark Web",
    "    cat [file]                       Visualizza il contenuto di un file",
    "    cd [dir]                         Passa a una directory diversa",
    "    changelog                        Visualizza il registro delle modifiche",
    "    check [script] [args...]         Stampa i log di uno script nel Terminale",
    "    clear                            Cancella tutto il testo nel Terminale ",
    "    cls                              Vedi il comando 'clear' ",
    "    connect [hostname]               Connettiti a un server remoto",
    "    cp [src] [dest]                  Copia un file",
    "    download [script/text file]      Scarica script o file di testo sul tuo computer",
    "    upload [dir]                     Carica script o file di testo dal tuo computer",
    "    expr [math expression]           Valuta un'espressione matematica",
    "    free                             Controlla l'utilizzo della memoria (RAM) della macchina",
    "    grep [opts]... pattern [file]... Cerca PATTERN (stringa o espressione regolare) in ogni FILE e stampa i risultati nel Terminale",
    "         [-O] [target file]",
    "    grow                             Aumenta il denaro disponibile sul conto bancario del server tramite hacking",
    "    hack                             Viola la macchina corrente",
    "    help [command]                   Visualizza questo testo di aiuto o quello di un comando",
    "    history [-c]                     Visualizza la cronologia del Terminale",
    "    home                             Connettiti al computer di casa",
    "    hostname                         Visualizza il nome host della macchina",
    "    ipaddr                           Visualizza l'indirizzo IP della macchina",
    "    kill [script/pid] [args...]      Interrompe lo script specificato sul server corrente ",
    "    killall                          Interrompe tutti gli script in esecuzione sulla macchina corrente",
    "    ls [dir] [-l] [-h] [-g pattern]  Visualizza tutti i file presenti sulla macchina",
    "    lscpu                            Visualizza il numero di core della CPU sulla macchina",
    "    mem [script] [-t n]              Visualizza la quantità di RAM necessaria per eseguire lo script",
    "    mkdir                            Non esegue alcuna operazione. Consulta il relativo help per saperne di più.",
    "    mv [src] [dest]                  Sposta o rinomina un file di testo o uno script",
    "    nano [files...]                  Editor di testo: apre e modifica script o file di testo",
    "    ps                               Visualizza tutti gli script attualmente in esecuzione",
    "    rm [OPTIONS]... [FILE]...        Elimina un file dal server",
    "    run [script] [-t n] [--tail]     Esegue un programma, uno script o un contratto di codice",
    "        [--ram-override n]",
    "        [--temporary] [args...]",
    "    scan                             Elenca tutte le connessioni di rete immediatamente disponibili",
    "    scan-analyze [d] [-a]            Visualizza le informazioni sui server fino a d nodi di distanza",
    "    scp [files...] [server]          Copia script, file di testo o file .lit su un server di destinazione",
    "    sudov                            Indica se disponi dell'accesso root su questo computer",
    "    tail [script/pid] [args...]      Visualizza i log dinamici dello script specificato",
    "    top                              Visualizza tutti gli script in esecuzione e il relativo utilizzo di RAM",
    "    unalias [alias name]             Elimina l'alias specificato",
    "    vim [files...]                   Editor di testo: apre e modifica file in modalità vim",
    "    weaken                           Riduce il livello di sicurezza della macchina corrente",
    "    wget [url] [target file]         Recupera codice o testo da un server web",
    " ",
  ].join("\n"),
  "terminal.help.error.usage": "Uso non corretto del comando help. Sintassi: help",
  "terminal.help.error.missing": "Nessuna voce di aiuto corrisponde a '{command}'",
  "tutorial.previous": "Indietro",
  "tutorial.next": "Avanti",
  "tutorial.exit": "Esci dal tutorial",
  "tutorial.finish": "Termina tutorial",
  "tutorial.header": "Tutorial",
  "tutorial.start.welcome": "Benvenuto in Bitburner, un GDR incrementale a tema cyberpunk!",
  "tutorial.start.setting": "Il gioco è ambientato in un futuro oscuro e distopico... L'anno è il 2077...",
  "tutorial.start.basics": "Questo tutorial ti mostrerà le basi del gioco. Puoi saltarlo in qualsiasi momento.",
  "tutorial.start.replay": "Puoi ripetere il tutorial aprendo Options e scegliendo 'Repeat Tutorial'.",
  "tutorial.start.collapse": "Puoi anche ridurre questo riquadro per nascondere temporaneamente il tutorial.",
  "tutorial.stats.go": "Per iniziare, apri la pagina Stats. Fai clic su",
  "tutorial.stats.menu": "nel menu di navigazione principale (sul lato sinistro dello schermo)",
  "tutorial.stats.description":
    "mostra molte informazioni importanti sui tuoi progressi, come abilità, denaro e bonus.",
  "tutorial.terminal.go": "Apriamo il terminale del tuo computer facendo clic su",
  "tutorial.terminal.menu": "nel menu di navigazione principale.",
  "tutorial.terminal.description":
    "serve per interagire con il tuo computer di casa e con tutte le altre macchine sparse per il mondo.",
  "tutorial.terminal.help.prompt": "Proviamo. Per prima cosa inserisci",
  "tutorial.terminal.help.enter": "(Dopo aver digitato il comando, non dimenticare di premere Invio)",
  "tutorial.terminal.ls.description":
    "mostra tutti i comandi disponibili nel Terminale, come usarli e a cosa servono. Proviamo un altro comando. Inserisci",
  "tutorial.terminal.ls.shortFor": '( "ls" è l’abbreviazione di "list", cioè elenco )',
  "tutorial.terminal.scan.description":
    "è un comando semplice che elenca i file del computer. Per ora mostra che sul tuo computer hai un programma chiamato NUKE.exe. Vedremo più avanti a cosa serve. Dal terminale del computer di casa puoi connetterti ad altre macchine in tutto il mondo. Per farlo, inserisci",
  "tutorial.terminal.scanAnalyze.description":
    "mostra tutte le connessioni di rete disponibili: in altre parole, elenca i server raggiungibili dal computer a cui sei connesso. Ogni server è identificato dal suo hostname.",
  "tutorial.terminal.scanAnalyze.choose": "Bene, ma ci sono tantissimi server. Quale dovresti raggiungere?",
  "tutorial.terminal.scanAnalyze.prompt": "mostra informazioni più dettagliate sui server della rete. Prova!",
  "tutorial.terminal.scanAnalyze2.description":
    "mostra informazioni più dettagliate su ogni server a cui puoi connetterti (quelli a un nodo di distanza). Puoi eseguire scan-analyze anche con una profondità maggiore. Proviamo con profondità 2 usando questo comando:",
  "tutorial.terminal.connect.description":
    "Ora puoi vedere le informazioni sui server fino a due nodi di distanza e capire come raggiungerli attraverso la rete. Puoi connetterti solo a un server distante un nodo. Per connetterti a una macchina, usa",
  "tutorial.terminal.connect.results": "Dai risultati di",
  "tutorial.terminal.connect.n00dles":
    "vediamo che il server n00dles è a un solo nodo di distanza. Connettiamoci usando:",
  "tutorial.terminal.analyze.connected": "Ora sei connesso a un'altra macchina! Cosa puoi fare? Puoi violarla!",
  "tutorial.terminal.analyze.money":
    "Nel 2077 la valuta è diventata digitale e decentralizzata. Persone e aziende conservano il proprio denaro su server e computer. Con le tue abilità di hacking puoi violare i server per rubare denaro e fare esperienza.",
  "tutorial.terminal.analyze.diagnostics": "Prima di provare a violare un server, esegui una diagnosi con",
  "tutorial.terminal.nuke.when": "Quando",
  "tutorial.terminal.nuke.done": "termina, mostrerà informazioni utili per violare il server.",
  "tutorial.terminal.nuke.root":
    "Per questo server basta un'abilità di hacking pari a 1, quindi puoi violarlo già ora. Prima, però, devi ottenere l'accesso root. Il programma NUKE.exe che hai visto sul computer di casa è un virus che ti darà accesso root a una macchina se ci sono abbastanza porte aperte.",
  "tutorial.terminal.nuke.ports":
    "mostra che su questa macchina non è necessario aprire porte perché il virus NUKE funzioni. Avvialo con",
  "tutorial.terminal.manualHack.root": "Ora hai l'accesso root! Puoi violare il server con",
  "tutorial.terminal.manualHack.try": "Prova adesso.",
  "tutorial.terminal.mechanics.attempt":
    "Stai tentando di violare il server. Un hack richiede tempo e ha una probabilità di riuscita limitata. Tempo e probabilità dipendono da vari fattori, tra cui la tua abilità di hacking e il livello di sicurezza del server.",
  "tutorial.terminal.mechanics.success":
    "Se l'hack riesce, ruberai una percentuale del denaro totale del server. Questa percentuale dipende dalla tua abilità di hacking e dal livello di sicurezza del server.",
  "tutorial.terminal.mechanics.deplete":
    "Il denaro di un server non è illimitato. Se continui a violarlo e a prosciugarne i fondi, i tuoi guadagni diminuiranno. Dovrai usare",
  "tutorial.terminal.mechanics.grow": "per convincere l'azienda ad aggiungere denaro al server, e",
  "tutorial.terminal.mechanics.weaken": "che aumenta la velocità di hack e grow.",
  "tutorial.terminal.home.fromServer": "Da qualsiasi server puoi tornare a casa con",
  "tutorial.terminal.home.back": "Torniamo a casa prima di creare il nostro primo script!",
  "tutorial.terminal.nano.intro":
    "L'hacking è la meccanica centrale del gioco ed è necessario per progredire. Ma non vorrai passare tutto il tempo a violare i server manualmente. Puoi automatizzare l'hacking scrivendo script!",
  "tutorial.terminal.nano.create": "Per creare uno script o modificarne uno esistente, puoi usare",
  "tutorial.terminal.nano.extensions":
    "Gli script devono terminare con un'estensione (.js, .jsx, .ts, .tsx). Creiamone uno inserendo",
  "tutorial.scriptEditor.intro":
    "Questo è l'editor di script. Qui puoi programmare i tuoi script. Fai clic su questo testo per copiarlo e incollarlo nell'editor:",
  "tutorial.scriptEditor.explain":
    "Se hai già qualche nozione di programmazione, questo codice dovrebbe essere facile da capire. Lo script violerà continuamente il server n00dles.",
  "tutorial.scriptEditor.search":
    "Usa la ricerca in basso per trovare e consultare rapidamente la documentazione delle API NS.",
  "tutorial.scriptEditor.api": "Per aprire la documentazione delle API NS",
  "tutorial.scriptEditor.apiLink": "fai clic sul collegamento in basso.",
  "tutorial.scriptEditor.save": "Per salvare e chiudere l'editor, premi il pulsante in basso.",
  "tutorial.terminal.free.intro":
    "Ora avvieremo lo script. Gli script richiedono una certa quantità di RAM e possono essere eseguiti su qualsiasi macchina su cui hai accesso root. La quantità di RAM varia da server a server. Puoi anche acquistare altra RAM per il tuo server di casa.",
  "tutorial.terminal.free.prompt": "Per controllare quanta RAM è disponibile su questa macchina, inserisci",
  "tutorial.terminal.run.intro":
    "Su questa macchina abbiamo 8 GB di RAM libera, sufficienti per il nostro script. Avviamolo con",
  "tutorial.terminal.active.running":
    "Lo script è in esecuzione! Continuerà a lavorare in background e si fermerà quando il codice termina (lo script n00dles.js non terminerà mai, perché contiene un ciclo infinito).",
  "tutorial.terminal.active.earn":
    "Gli script possono fruttarti denaro ed esperienza di hacking passivamente. Guadagneranno anche mentre sei offline, ma a un ritmo un po' più lento.",
  "tutorial.terminal.active.stats": "Vediamo alcune statistiche degli script in esecuzione: fai clic su",
  "tutorial.activeScripts.info":
    "Questa pagina mostra gli script in esecuzione su tutti i server e ti aiuta a capire come stanno andando.",
  "tutorial.activeScripts.home": "Fai clic su Home per vedere gli script in esecuzione lì.",
  "tutorial.activeScripts.script": "Poi fai clic su n00dles.js per visualizzare le informazioni sullo script.",
  "tutorial.activeScripts.terminal": "Torniamo al",
  "tutorial.terminal.tail.intro":
    "Un'ultima cosa sugli script: ognuno tiene un registro di ciò che sta facendo. Puoi leggerlo con il comando tail. Provalo sullo script appena avviato digitando",
  "tutorial.terminal.tail.outcome":
    "Per ora il registro potrebbe contenere poco, o anche essere vuoto, perché lo script è appena partito... ricontrollalo tra qualche minuto!",
  "tutorial.terminal.tail.docs": "Queste sono le basi dell'hacking. Per saperne di più sugli script, seleziona",
  "tutorial.terminal.tail.docsMenu": "nel menu di navigazione principale per consultare la documentazione.",
  "tutorial.terminal.tail.continue": "Per ora, passiamo ad altro!",
  "tutorial.hacknet.earn":
    "L'hacking non è l'unico modo per guadagnare. Puoi ottenere entrate passive anche acquistando e potenziando gli Hacknet Nodes. Apriamo",
  "tutorial.hacknet.menu": "dal menu di navigazione principale.",
  "tutorial.hacknet.purchase":
    "Qui puoi acquistare nuovi Hacknet Nodes e potenziare quelli che possiedi. Compriamone uno.",
  "tutorial.hacknet.purchased":
    "Hai appena acquistato un Hacknet Node! Genererà denaro passivamente, sia online che offline. Quando avrai abbastanza denaro, potrai potenziare il nodo appena acquistato qui sotto.",
  "tutorial.hacknet.world": "Apriamo",
  "tutorial.world.description":
    "Questa pagina elenca i luoghi che puoi visitare. In ognuno puoi fare qualcosa. Il mondo offre tanti contenuti: esplora e scoprili!",
  "tutorial.world.last": "Infine, fai clic su",
  "tutorial.documentation.intro":
    "Questa pagina raccoglie molta documentazione sui contenuti e le meccaniche del gioco. È tanta, ma ti consiglio di leggerla, o almeno scorrerla, prima di iniziare. Alcune pagine si sbloccano solo più avanti.",
  "tutorial.documentation.links":
    "Se fai clic su un collegamento tenendo premuto Ctrl (Control su Mac), si aprirà in una nuova scheda. Se giochi alla versione Steam, si aprirà nel browser predefinito.",
  "tutorial.documentation.suggest": "Ti consiglio almeno di consultare queste pagine:",
  "tutorial.documentation.beginner":
    "Una guida per i nuovi giocatori che accompagna gran parte delle prime fasi del gioco.",
  "tutorial.documentation.api": "Il riferimento di tutte le API NS.",
  "tutorial.documentation.faq": "Le risposte alle domande più frequenti dei nuovi giocatori.",
  "tutorial.documentation.best":
    "Questa documentazione è il posto migliore per trovare informazioni aggiornate, soprattutto se ti blocchi. Se non trovi una risposta, chiedi su Discord.",
  "tutorial.documentation.outdated": "La documentazione su readthedocs è obsoleta e non più mantenuta. Non usarla!",
  "tutorial.documentation.end": "Il tutorial è finito. Buon divertimento!",
  "tutorial.link.beginner": "Guida per principianti",
  "tutorial.link.nsApi": "Documentazione delle API NS",
};

const italianTerminalHelpLines: Record<string, string> = {
  "Create or display aliases. An alias enables a replacement of a word with another string.":
    "Crea o visualizza alias. Un alias consente di sostituire una parola con un'altra stringa.",
  "It can be used to abbreviate a commonly used command, or commonly used parts of a command. The NAME":
    "Può essere utilizzato per abbreviare un comando di uso frequente o parti di esso. Il NAME",
  "of an alias defines the word that will be replaced, while the VALUE defines what it will be replaced by. For example,":
    "di un alias definisce la parola da sostituire, mentre il VALUE definisce la stringa sostitutiva. Ad esempio,",
  "you could create the alias 'nuke' for the Terminal command 'run NUKE.exe' using the following:":
    "puoi creare l'alias 'nuke' per il comando del Terminale 'run NUKE.exe' nel modo seguente:",
  "Then, to run the NUKE.exe program you would just have to enter 'nuke' in Terminal rather than the full command.":
    "Per eseguire il programma NUKE.exe, ti basterà digitare 'nuke' nel Terminale invece del comando completo.",
  "It is important to note that 'default' aliases will only be substituted for the first word of a Terminal command. For":
    "È importante ricordare che gli alias 'default' vengono sostituiti solo quando corrispondono alla prima parola di un comando del Terminale. Per",
  "example, if the following alias was set:": "esempio, se fosse stato definito il seguente alias:",
  "and then you tried to run the following terminal command:":
    "e poi provassi a eseguire il seguente comando nel Terminale:",
  "This would fail because the worm alias is not the first word of a Terminal command. To allow an alias to be substituted":
    "L'operazione non riuscirebbe, perché l'alias 'worm' non è la prima parola del comando. Per consentire la sostituzione di un alias",
  "anywhere in a Terminal command, rather than just the first word, you must set it to be a global alias using the -g flag:":
    "in qualsiasi punto di un comando del Terminale, e non solo come prima parola, devi impostarlo come alias globale usando il flag -g:",
  "Now, the 'worm' alias will be substituted anytime it shows up as an individual word in a Terminal command.":
    "A questo punto, l'alias 'worm' verrà sostituito ogni volta che compare come parola singola in un comando del Terminale.",
  "Entering just the command 'alias' without any arguments prints the list of all defined aliases in the reusable form":
    "Digitando il comando 'alias' senza argomenti, il Terminale mostra l'elenco di tutti gli alias definiti nel formato riutilizzabile",
  "'alias NAME=VALUE' on the Terminal.": "'alias NAME=VALUE'.",
  "The 'unalias' command can be used to remove aliases.": "Il comando 'unalias' permette di rimuovere gli alias.",
  "NOTE:  The --all alias is reserved for removal.": "NOTA: l'alias --all è riservato alla rimozione.",
  "Prints details and statistics about the current server. The information that is printed includes basic":
    "Visualizza dettagli e statistiche del server corrente. Le informazioni includono dati di base",
  "server details such as the hostname, whether the player has root access, what ports are opened/closed, and also":
    "sul server, come il nome host, l'eventuale accesso root del giocatore e le porte aperte o chiuse, oltre a",
  "hacking-related information such as an estimated chance to successfully hack, an estimate of how much money is":
    "informazioni sull'hacking, come la probabilità stimata di riuscita e la quantità di denaro stimata",
  "available on the server, etc.": "disponibile sul server.",
  "Installs a backdoor on the current server, which allows the player to connect to it from any":
    "Installa una backdoor sul server corrente e permette al giocatore di connettersi ad esso da qualsiasi altro",
  "server. It may also grant a secret bonus, such as store discounts, depending on the server.":
    "server. A seconda del server, può anche concedere un bonus segreto, come sconti nei negozi.",
  "Requires root access to run.": "Per essere eseguito richiede l'accesso root.",
  "Purchase a program through the Dark Web. Requires a TOR router to use.":
    "Acquista un programma tramite il Dark Web. Per usarlo è necessario un router TOR.",
  "If this command is ran with the '-l' flag, it will display a list of all programs that can be bought through the":
    "Se esegui il comando con il flag '-l', verrà mostrato l'elenco di tutti i programmi acquistabili tramite il",
  "dark web to the Terminal, as well as their costs.":
    "Dark Web nel Terminale, insieme ai relativi prezzi.",
  "If this command is ran with the '-a' flag, it will attempt to purchase all unowned programs.":
    "Se esegui il comando con il flag '-a', proverà ad acquistare tutti i programmi che non possiedi.",
  "Otherwise, the name of the program must be passed in as a parameter. This name is NOT case-sensitive.":
    "Altrimenti, devi passare il nome del programma come parametro. Il nome non distingue tra maiuscole e minuscole.",
  "Display message (.msg), literature (.lit), script (.js, .jsx, .ts, .tsx), or text (.txt, .json, .css) files. Examples:":
    "Visualizza file di messaggio (.msg), letteratura (.lit), script (.js, .jsx, .ts, .tsx) o testo (.txt, .json, .css). Esempi:",
  "Change to the specified directory. You cannot change to a directory that does not exist. Examples:":
    "Passa alla directory specificata. Non puoi passare a una directory inesistente. Esempi:",
  "Display changelog.": "Visualizza il changelog (cronologia delle modifiche).",
  "Print the logs of the script specified by the script name and arguments to the Terminal. Each argument must be separated by":
    "Stampa nel Terminale i log dello script indicato tramite nome e argomenti. Ogni argomento deve essere separato da",
  "a space. Remember that a running script is uniquely":
    "uno spazio. Ricorda che uno script in esecuzione è identificato in modo univoco",
  "identified both by its name and the arguments that are used to start it. So, if a script was ran with the following arguments:":
    "sia dal nome sia dagli argomenti usati per avviarlo. Quindi, se uno script è stato eseguito con questi argomenti:",
  "Then to run the 'check' command on this script you would have to pass the same arguments in:":
    "Per usare il comando 'check' su questo script, devi passare gli stessi argomenti:",
  "Clear the Terminal screen, deleting all of the text. Note that this does not delete the user's command history, so using the up":
    "Pulisce la schermata del Terminale eliminando tutto il testo. La cronologia dei comandi non viene cancellata, quindi puoi ancora usare la freccia su",
  "and down arrow keys is still valid. Also note that this is permanent and there is no way to undo this. Synonymous with 'cls' command":
    "e la freccia giù. L'operazione è definitiva e non può essere annullata. È equivalente al comando 'cls'.",
  "and down arrow keys is still valid. Also note that this is permanent and there is no way to undo this. Synonymous with 'clear' command":
    "e la freccia giù. L'operazione è definitiva e non può essere annullata. È equivalente al comando 'clear'.",
  "Connect to a remote server. The hostname of the remote server must be given as the argument":
    "Si connette a un server remoto. Devi specificare il nome host del server come argomento",
  "to this command. Note that only servers that are immediately adjacent to the current server in the network,":
    "del comando. Tieni presente che puoi connetterti solo ai server immediatamente adiacenti a quello corrente nella rete,",
  "servers with an installed backdoor, and your owned servers (Server.purchasedByPlayer is true) can be connected to.":
    "ai server con una backdoor installata e ai server di tua proprietà (Server.purchasedByPlayer è true).",
  "To see which servers can be connected to, use the 'scan' command.":
    "Per vedere a quali server puoi connetterti, usa il comando 'scan'.",
  "Copy a file on this server. To copy a file to another server use scp.":
    "Copia un file su questo server. Per copiarlo su un altro server, usa scp.",
  "Downloads a script or text file to your computer (like your real life computer).":
    "Scarica uno script o un file di testo sul tuo computer (quello reale).",
  "You can also download all of your scripts/text files as a zip file using the following Terminal commands:":
    "Puoi anche scaricare tutti i tuoi script o file di testo in un archivio ZIP usando questi comandi del Terminale:",
  "Download all scripts and text files: download *": "Scarica tutti gli script e i file di testo: download *",
  "Download all JS scripts: download *.js": "Scarica tutti gli script JS: download *.js",
  "Download all text files: download *.txt": "Scarica tutti i file di testo: download *.txt",
  "Uploads a directory from your computer into the game.":
    "Carica nel gioco una directory dal tuo computer.",
  "Evaluate a simple mathematical expression. Supports native JavaScript operators:":
    "Valuta una semplice espressione matematica. Supporta gli operatori JavaScript:",
  "Example:": "Esempio:",
  'Except for the dot ("."), parentheses ("(" and ")"), and the letters "e" and "E" (used for scientific notation),':
    'Ad eccezione del punto ("."), delle parentesi ("(" e ")") e delle lettere "e" ed "E" usate per la notazione scientifica,',
  "most non-digit characters are not allowed and will be removed from the input.":
    "la maggior parte dei caratteri non numerici non è consentita e verrà rimossa dall'input.",
  "Some edge cases may need to be enclosed in quotes to evaluate correctly.":
    "Alcuni casi particolari potrebbero dover essere racchiusi tra virgolette per essere valutati correttamente.",
  "Displays the memory usage on the current machine. Print the amount of RAM that is available on the current server as well as":
    "Mostra l'utilizzo della memoria sulla macchina corrente e la quantità di RAM disponibile sul server, oltre a",
  "how much of it is being used.": "quanta ne viene utilizzata.",
  "Search for PATTERN in each FILE and print results to terminal.":
    "Cerca PATTERN in ogni FILE e stampa i risultati nel Terminale.",
  "Example: grep -n -h 'hello world' file1.js file2.txt -O output.txt -C 10 -V":
    "Esempio: grep -n -h 'hello world' file1.js file2.txt -O output.txt -C 10 -V",
  "OPTIONS:": "OPZIONI:",
  "output this usage message and exit": "mostra questo messaggio d'uso e termina",
  "Search control:": "Controllo della ricerca:",
  "search for PATTERN in each FILE on server. Ignores any FILE argument(s) passed":
    "cerca PATTERN in ogni FILE del server. Ignora gli eventuali argomenti FILE specificati",
  "search for PATTERN in terminal output. Ignores any FILE argument(s) passed":
    "cerca PATTERN nell'output del Terminale. Ignora gli eventuali argomenti FILE specificati",
  "Pattern selection and interpretation:": "Selezione e interpretazione del pattern:",
  "PATTERN is basic regular expression. PATTERN is a string by default":
    "PATTERN è un'espressione regolare di base. Per impostazione predefinita, PATTERN è una stringa",
  "Output control:": "Controllo dell'output:",
  "stop after NUM selected lines": "si ferma dopo NUM righe selezionate",
  "print filename with output lines. Default when multiple FILE arguments passed":
    "stampa il nome del file insieme alle righe trovate. Predefinito se vengono specificati più argomenti FILE",
  "suppress printing file name with output lines. Default when one FILE argument passed. Overrides -H":
    "non stampa il nome del file insieme alle righe trovate. Predefinito se viene specificato un solo argomento FILE. Ha la precedenza su -H",
  "print line number with output lines": "stampa il numero di riga insieme alle righe trovate",
  "suppress printing to terminal": "non stampa i risultati nel Terminale",
  "pipe output to text file. The following argument must be a valid text file (.txt, .json, .css). Does NOT overwrite by default":
    "reindirizza l'output in un file di testo. L'argomento successivo deve essere un file valido (.txt, .json, .css). Per impostazione predefinita NON sovrascrive i file",
  "combine with [-O/--output] to allow overwriting provided output file":
    "si usa insieme a [-O/--output] per consentire la sovrascrittura del file di output specificato",
  "Context control:": "Controllo del contesto:",
  "print NUM lines of leading context": "stampa NUM righe di contesto precedente",
  "print NUM lines of trailing context": "stampa NUM righe di contesto successivo",
  "print NUM lines of output context": "stampa NUM righe di contesto nell'output",
  "Miscellaneous:": "Varie:",
  "print PATTERN, count of matches and FILE(s) searched after regular output":
    "stampa PATTERN, il numero di corrispondenze e i FILE analizzati dopo l'output normale",
  "select non-matching lines": "seleziona le righe che non corrispondono",
  "Regular OPTIONs may be combined into one. Context, max-count and output OPTIONs must be separated. Example: grep test -VnH* -O output.txt -C 5":
    "Le OPTION standard possono essere combinate. Le opzioni di contesto, max-count e output devono essere separate. Esempio: grep test -VnH* -O output.txt -C 5",
  "By default PATTERN is interpreted as a simple string.": "Per impostazione predefinita, PATTERN viene interpretato come una semplice stringa.",
  "At least one FILE argument must be passed, or pass -*/--search-all to search all files.":
    "È necessario specificare almeno un argomento FILE oppure usare -*/--search-all per cercare in tutti i file.",
  "The argument immediately following -m, -O and -B/A/C will be interpreted as the parameter for that OPTION.":
    "L'argomento subito dopo -m, -O e -B/A/C verrà interpretato come parametro della relativa OPTION.",
  'If encountering difficulties with argument parsing, consider explicitly passing a string as PATTERN. Example: grep -G "(complex|regexp|\\w+)" script.js':
    'Se si verificano problemi nell\'analisi degli argomenti, passa esplicitamente una stringa come PATTERN. Esempio: grep -G "(complex|regexp|\\w+)" script.js',
  "Spoof transactions in the current server. Increasing the money available by hacking. Requires root access.":
    "Simula transazioni sul server corrente, aumentando il denaro disponibile tramite hacking. Richiede l'accesso root.",
  "For additional information please go to Documentation > Resources > NS API Documentation > Grow.":
    "Per ulteriori informazioni, consulta Documentation > Resources > NS API Documentation > Grow.",
  "For additional information please go to Documentation > Resources > NS API Documentation > Hack.":
    "Per ulteriori informazioni, consulta Documentation > Resources > NS API Documentation > Hack.",
  "Display Terminal help information. Without arguments, 'help' prints a list of all valid Terminal commands and a brief":
    "Visualizza l'help del Terminale. Senza argomenti, 'help' mostra l'elenco di tutti i comandi validi del Terminale e una breve",
  "description of their functionality. You can also pass the name of a Terminal command as an argument to 'help' to print":
    "descrizione delle rispettive funzioni. Puoi anche passare a 'help' il nome di un comando del Terminale per visualizzare",
  "more detailed information about the Terminal command. Examples:":
    "informazioni più dettagliate sul comando. Esempi:",
  "Without arguments, displays the terminal command history. To clear the history, pass in the '-c' argument.":
    "Senza argomenti, visualizza la cronologia dei comandi del Terminale. Per cancellarla, passa l'argomento '-c'.",
  "Connect to your home computer. This will work no matter what server you are currently connected to.":
    "Si connette al computer di casa, indipendentemente dal server a cui sei attualmente connesso.",
  "Prints the hostname of the current server": "Visualizza il nome host del server corrente.",
  "Prints the IP address of the current server": "Visualizza l'indirizzo IP del server corrente.",
  "Requires root access.": "Richiede l'accesso root.",
  "Kill the script specified by the script name and arguments OR by its PID.":
    "Termina lo script specificato tramite nome e argomenti oppure tramite PID.",
  "If you are killing the script using its filename and arguments, then each":
    "Se termini lo script usando il nome del file e i relativi argomenti, ciascun",
  "argument must be separated by a space. Remember that a running script is":
    "argomento deve essere separato da uno spazio. Ricorda che uno script in esecuzione è",
  "uniquely identified by both its name and the arguments that are used to start":
    "identificato in modo univoco sia dal nome sia dagli argomenti usati per",
  "it. So, if a script was ran with the following arguments:":
    "avviarlo. Quindi, se uno script è stato eseguito con i seguenti argomenti:",
  "Then to kill this script the same arguments would have to be used:":
    "Per terminare lo script, dovrai usare gli stessi argomenti:",
  "If you are killing the script using its PID, then the PID argument must be numeric":
    "Se termini lo script tramite PID, l'argomento PID deve essere numerico.",
  "Kills all scripts on the current server.": "Termina tutti gli script sul server corrente.",
  "The ls command, with no arguments, prints all files and directories on the current server's directory to the Terminal screen.":
    "Senza argomenti, il comando ls visualizza nel Terminale tutti i file e le directory presenti nella directory corrente del server.",
  "The files will be displayed in alphabetical order.": "I file vengono visualizzati in ordine alfabetico.",
  "The 'dir' optional parameter can be used to display files/directories in another directory.":
    "Il parametro opzionale 'dir' permette di visualizzare i file o le directory di un'altra directory.",
  "The '-l' optional parameter allows you to force each item onto a single line, displaying two columns for the script's RAM usage and filesize.":
    "Il parametro opzionale '-l' forza la visualizzazione di ogni elemento su una sola riga e aggiunge due colonne con l'utilizzo di RAM e la dimensione del file.",
  "The '-h' optional parameter allows you to display the filesize from '-l' in human readable format (e.g. KB, MB, GB) instead of bytes.":
    "Il parametro opzionale '-h' mostra la dimensione del file ottenuta con '-l' in un formato leggibile (ad es. KB, MB, GB) invece che in byte.",
  "The '--grep pattern' optional parameter can be used to only display files whose filenames match the specified pattern.":
    "Il parametro opzionale '--grep pattern' mostra solo i file il cui nome corrisponde al pattern specificato.",
  "List all files with the '.js' extension in the current directory:":
    "Elenca tutti i file con estensione '.js' nella directory corrente:",
  "List all files with the '.js' extension in the root directory:":
    "Elenca tutti i file con estensione '.js' nella directory principale:",
  "List all files with the word 'purchase' in the filename, in the 'scripts' directory:":
    "Elenca tutti i file con la parola 'purchase' nel nome, nella directory 'scripts':",
  "Prints the number of CPU Cores the current server has":
    "Visualizza il numero di core CPU del server corrente.",
  "Displays the amount of RAM needed to run the specified script with a single thread. The command can also be used to print":
    "Visualizza la quantità di RAM necessaria per eseguire lo script specificato con un solo thread. Il comando può anche mostrare",
  "the amount of RAM needed to run a script with multiple threads using the '-t' flag. If the '-t' flag is specified, then":
    "la quantità di RAM necessaria per eseguire uno script con più thread usando il flag '-t'. Se specifichi il flag '-t',",
  "an argument for the number of threads must be passed in afterwards. Examples:":
    "devi poi specificare il numero di thread. Esempi:",
  "The first example above will print the amount of RAM needed to run 'foo.js' with a single thread. The second example":
    "Il primo esempio mostra la quantità di RAM necessaria per eseguire 'foo.js' con un solo thread. Il secondo esempio",
  "above will print the amount of RAM needed to run 'foo.js' with 50 threads.":
    "mostra la quantità di RAM necessaria per eseguire 'foo.js' con 50 thread.",
  "Move the source file to the specified destination. This can also be used to rename files.":
    "Sposta il file di origine nella destinazione specificata. Puoi usare il comando anche per rinominare i file.",
  "This command only works for scripts (.js, .jsx, .ts, .tsx) and text files (.txt, .json, .css). This command CANNOT be used to":
    "Questo comando funziona solo con script (.js, .jsx, .ts, .tsx) e file di testo (.txt, .json, .css). NON può essere usato per",
  "convert to different file types": "convertire i file in altri formati.",
  "Note that, unlike the Linux 'mv' command, the destination argument must be the":
    "A differenza del comando 'mv' di Linux, l'argomento di destinazione deve indicare il",
  "full filepath.": "percorso completo del file.",
  "Opens up the specified file(s) in the Script Editor. Only scripts (.js, .jsx, .ts, .tsx)":
    "Apre i file specificati nell'editor di script. È possibile modificare solo script (.js, .jsx, .ts, .tsx)",
  "or text files (.txt, .json, .css) can be edited using the Script Editor. If a file does not exist, a new":
    "o file di testo (.txt, .json, .css). Se il file non esiste, ne verrà creato",
  "one will be created.": "uno nuovo.",
  "If no options are provided, ps lists all running scripts.":
    "Se non specifichi opzioni, ps elenca tutti gli script in esecuzione.",
  "Remove the FILE(s).": "Rimuove il/i FILE specificato/i.",
  "Force removal of multiple files.": "Forza la rimozione di più file.",
  "Remove directories and their contents recursively.": "Rimuove ricorsivamente le directory e il loro contenuto.",
  "Do not treat '/' specially.": "Non tratta '/' in modo speciale.",
  "By default, rm does not operate on directories. To remove entire directories, use the --recursive (-r or -R) option.":
    "Per impostazione predefinita, rm non agisce sulle directory. Per rimuovere intere directory, usa l'opzione --recursive (-r o -R).",
  "To remove a file whose name starts with a '-', for example '-foo.js', use one of these commands:":
    "Per rimuovere un file il cui nome inizia con '-', ad esempio '-foo.js', usa uno dei seguenti comandi:",
  "Note that if you use rm to remove a file, the contents of the file will be lost. This is irreversible.":
    "Se usi rm per rimuovere un file, il suo contenuto andrà perso. L'operazione è irreversibile.",
  "Print information about scripts currently running on the server.":
    "Visualizza informazioni sugli script attualmente in esecuzione sul server.",
  "-g, --grep <pattern> Filter running scripts by filename using a search pattern.":
    "-g, --grep <pattern> Filtra gli script in esecuzione in base al nome del file usando un pattern di ricerca.",
  "The '[-t num_threads]', '[--tail]', `[--ram-override ram_in_GBs]`, [--temporary], and '[args...]' arguments are":
    "Gli argomenti '[-t num_threads]', '[--tail]', `[--ram-override ram_in_GBs]`, [--temporary] e '[args...]' sono",
  "Run a program, a script, or a coding contract.":
    "Esegue un programma, uno script o un contratto di programmazione.",
  "only valid when running a script. The '-t' flag is used to indicate that the script should be run with the specified":
    "validi solo quando esegui uno script. Il flag '-t' indica che lo script deve essere eseguito con il numero specificato",
  "number of threads. If the flag is omitted, then the script will be run with a single thread by default. The":
    "di thread. Se omesso, lo script viene eseguito con un solo thread. Il",
  "'--tail' flag is used to immediately open a tail window for the script being ran. The '--ram-override' flag is used":
    "flag '--tail' apre subito una finestra tail per lo script. Il flag '--ram-override' serve",
  "to override the amount of ram (per thread) the script is ran with. If the script ends up using more than that":
    "a sovrascrivere la quantità di RAM (per thread) assegnata allo script. Se lo script ne usa più di quella",
  "amount of ram it will crash. The '--temporary' flag is used to indicate that the script should be excluded from the":
    "quantità, andrà in errore. Il flag '--temporary' indica che lo script deve essere escluso dai",
  "save data. You must specify [file name] after 'run' and before any flags. You can use the built-in flags or mix them":
    "dati di salvataggio. Specifica [file name] dopo 'run' e prima di qualsiasi flag. Puoi usare i flag integrati o combinarli",
  "with your custom flags in any orders.": "con i tuoi flag personalizzati in qualsiasi ordine.",
  "Note: 'ns.args' only contains custom flags, not built-in flags. You can use '--' to end special args processing, if":
    "Nota: 'ns.args' contiene solo i flag personalizzati, non quelli integrati. Puoi usare '--' per terminare l'elaborazione speciale degli argomenti, se",
  "you want to explicitly pass these built-in flags to your script. For example:":
    "vuoi passare esplicitamente questi flag integrati allo script. Per esempio:",
  "- 'run a.js -t 5': Run a.js with 5 threads. 'ns.args' is an empty array.":
    "- 'run a.js -t 5': esegue a.js con 5 thread. 'ns.args' è un array vuoto.",
  "- 'run a.js -- -t 10': Run a.js with 1 thread. 'ns.args' is an array: ['-t', 10].":
    "- 'run a.js -- -t 10': esegue a.js con 1 thread. 'ns.args' è un array: ['-t', 10].",
  "[args...] represents a variable number of arguments that will be passed into the script. See the documentation":
    "[args...] rappresenta un numero variabile di argomenti da passare allo script. Consulta la documentazione",
  "about script arguments. Each specified argument must be separated by a space.":
    "sugli argomenti degli script. Separa ogni argomento con uno spazio.",
  "Prints all immediately-available network connection. This will print a list of all servers that you can currently connect":
    "Elenca tutte le connessioni di rete immediatamente disponibili e mostra i server a cui puoi connetterti",
  "to using the 'connect' Terminal command.": "con il comando 'connect' del Terminale.",
  "Prints detailed information about all servers up to [depth] nodes away on the network. Calling":
    "Mostra informazioni dettagliate su tutti i server raggiungibili nella rete entro [depth] nodi. Eseguendo",
  "'scan-analyze 1' will display information for the same servers that are shown by the 'scan' Terminal":
    "'scan-analyze 1' vengono mostrati gli stessi server elencati dal comando 'scan' del Terminale.",
  "command. This command also shows the relative paths to reach each server.":
    "Il comando mostra anche i percorsi relativi per raggiungere ciascun server.",
  "By default, the maximum depth that can be specified for 'scan-analyze' is 3. However, once you have":
    "Per impostazione predefinita, la profondità massima di 'scan-analyze' è 3. Quando ottieni",
  "the DeepscanV1.exe and DeepscanV2.exe programs, you can execute 'scan-analyze' with a depth up to":
    "i programmi DeepscanV1.exe e DeepscanV2.exe, puoi eseguire 'scan-analyze' con una profondità massima di",
  "5 and 10, respectively.": "5 e 10, rispettivamente.",
  "The information 'scan-analyze' displays about each server includes whether or not you have root access to it,":
    "Le informazioni mostrate da 'scan-analyze' includono l'eventuale accesso root al server,",
  "its required hacking level, the number of open ports required to run NUKE.exe on it, and how much RAM":
    "il livello di hacking richiesto, il numero di porte da aprire per eseguire NUKE.exe e la quantità di RAM",
  "it has.": "disponibile.",
  "By default, this command will not display servers that you have purchased. However, you can pass in the":
    "Per impostazione predefinita, il comando non mostra i server acquistati. Puoi però passare il",
  "-a flag at the end of the command if you would like to enable that.":
    "flag -a alla fine del comando per includerli.",
  "Copies the specified file(s) from the current server to the target server.":
    "Copia i file specificati dal server corrente al server di destinazione.",
  "This command only works for script files (.js, .jsx, .ts, .tsx), text files (.txt, .json, .css),":
    "Questo comando funziona solo con file di script (.js, .jsx, .ts, .tsx), file di testo (.txt, .json, .css)",
  "and literature files (.lit).": "e file di letteratura (.lit).",
  "The second argument passed in must be the hostname or IP of the target server. Examples:":
    "Il secondo argomento deve essere il nome host o l'indirizzo IP del server di destinazione. Esempi:",
  "Prints whether or not you have root access to the current machine":
    "Indica se disponi dell'accesso root alla macchina corrente.",
  "Displays dynamic logs for the script specified by the script name and arguments. Each argument must be separated":
    "Visualizza i log dinamici dello script indicato tramite nome e argomenti. Ogni argomento deve essere separato",
  "by a space. Remember that a running script is uniquely identified by both its name and the arguments that were used":
    "da uno spazio. Ricorda che uno script in esecuzione è identificato in modo univoco dal nome e dagli argomenti usati",
  "to run it. So, if a script was ran with the following arguments:":
    "per avviarlo. Quindi, se uno script è stato eseguito con i seguenti argomenti:",
  "Then in order to check its logs with 'tail' the same arguments must be used:":
    "Per visualizzarne i log con 'tail', devi usare gli stessi argomenti:",
  "Prints a list of all scripts running on the current server as well as their thread count and how much":
    "Visualizza tutti gli script in esecuzione sul server corrente, il numero di thread e la quantità totale",
  "RAM they are using in total.": "di RAM che utilizzano.",
  "Deletes the specified alias. Note that the double quotation marks are required.":
    "Elimina l'alias specificato. Le virgolette doppie sono obbligatorie.",
  "The --all command will remove ALL aliases that you have set.":
    "Il comando --all rimuove TUTTI gli alias impostati.",
  "As an example, if an alias was declared using:": "Per esempio, se un alias è stato definito così:",
  "Then it could be removed using:": "può essere rimosso così:",
  "It is not necessary to differentiate between global and non-global aliases when using 'unalias'":
    "Quando usi 'unalias' non è necessario distinguere tra alias globali e non globali.",
  "Reduces the security level of the current server. Decreasing the time it takes for all operations on this server.":
    "Riduce il livello di sicurezza del server corrente, diminuendo il tempo necessario per tutte le operazioni.",
  "For additional information please go to Documentation > Resources > NS API Documentation > Weaken.":
    "Per ulteriori informazioni, consulta Documentation > Resources > NS API Documentation > Weaken.",
  "Retrieves data from a URL and downloads it to a file on the current server. The data can only":
    "Recupera dati da un URL e li scarica in un file sul server corrente. I dati possono essere salvati solo",
  "be downloaded to a script (.js, .jsx, .ts, .tsx) or a text file (.txt, .json, .css).":
    "in uno script (.js, .jsx, .ts, .tsx) o in un file di testo (.txt, .json, .css).",
  "If the file already exists, it will be overwritten by this command.":
    "Se il file esiste già, questo comando lo sovrascrive.",
  "Note that it will not be possible to download data from many websites because they do not allow":
    "Tieni presente che non potrai scaricare dati da molti siti web perché non consentono la",
  "cross-origin resource sharing (CORS). Example:":
    "condivisione delle risorse tra origini diverse (CORS). Esempio:",
  "If a glob is provided as the only argument, nano can crawl directories and open all matching":
    "Se l'unico argomento è un glob, nano può esaminare le directory e aprire tutti i file corrispondenti",
  "files at once. nano cannot create files using globs, so your scripts must already exist.":
    "in una volta. nano non può creare file usando glob: gli script devono già esistere.",
  "If a glob is provided as the only argument, vim can crawl directories and open all matching":
    "Se l'unico argomento è un glob, vim può esaminare le directory e aprire tutti i file corrispondenti",
  "files at once. vim cannot create files using globs, so your scripts must already exist.":
    "in una volta. vim non può creare file usando glob: gli script devono già esistere.",
  "Examples:": "Esempi:",
};

const terminalHelpOptionPrefixes = [
  "--help",
  "-* --search-all",
  "-p --pipe-terminal",
  "-R, --regexp",
  "-m --max-count NUM",
  "-H --with-filename",
  "-h --no-filename",
  "-n --line-number",
  "-q --quiet --silent",
  "-O --output OUTFILE",
  "-f --allow-overwrite",
  "-B --before-context NUM",
  "-A --after-context NUM",
  "-C --context NUM",
  "-V --verbose",
  "-v --invert-match",
  "-f, --force",
  "-r, -R, --recursive",
  "--no-preserve-root",
  "-g, --grep <pattern>",
];

export function translateTerminalHelpLine(line: string): string {
  const trimmed = line.trim();
  let translation = italianTerminalHelpLines[trimmed];
  if (translation === undefined && trimmed.startsWith("Usage:")) {
    translation = `Uso:${trimmed.slice("Usage:".length)}`;
  }
  if (translation === undefined) {
    const optionPrefix = terminalHelpOptionPrefixes.find(
      (prefix) => trimmed.startsWith(prefix) && /\s/.test(trimmed[prefix.length] ?? ""),
    );
    if (optionPrefix !== undefined) {
      const remainder = trimmed.slice(optionPrefix.length);
      const spacing = remainder.match(/^\s*/)?.[0] ?? "";
      const optionDescription = remainder.slice(spacing.length);
      const translatedDescription = italianTerminalHelpLines[optionDescription];
      if (translatedDescription !== undefined) {
        translation = `${optionPrefix}${spacing}${translatedDescription}`;
      }
    }
  }
  if (translation === undefined) return line;
  const leading = line.match(/^\s*/)?.[0] ?? "";
  const trailing = line.match(/\s*$/)?.[0] ?? "";
  return `${leading}${translation}${trailing}`;
}

const catalogs: Record<Language, Partial<Record<TranslationKey, string>>> = {
  en: englishCatalog,
  it: italianCatalog,
};

export const LanguageChanged = new EventEmitter<[Language]>();

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "it";
}

export function setLanguage(language: Language): void {
  Settings.Language = language;
  LanguageChanged.emit(language);
}

export function translate(key: TranslationKey, language: Language = Settings.Language): string {
  if (!isLanguage(language)) return englishCatalog[key];
  return catalogs[language][key] ?? englishCatalog[key];
}

export function useTranslation(): (key: TranslationKey) => string {
  const [language, updateLanguage] = useState(Settings.Language);

  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);

  return useCallback((key: TranslationKey) => translate(key, language), [language]);
}
