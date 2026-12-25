import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const menuTranslations: Record<string, string> = {
  System: "Sistema",
  Interface: "Interfaccia",
  "Numeric Display": "Visualizzazione numerica",
  Gameplay: "Gioco",
  Misc: "Varie",
  "Remote API": "API remota",
  "Key Binding": "Scorciatoie da tastiera",
  "Autoexec Script + Args": "Script autoexec + argomenti",
  'Path to a script (with optional args) to run on game load. The script will be run on home, launched before any saved running scripts. It will have the "temporary" setting, so if it stays running it won\'t be saved.':
    "Percorso di uno script (con argomenti facoltativi) da eseguire all'avvio del gioco. Verrà avviato su home prima degli altri script salvati e avrà l'impostazione \"temporary\", quindi non verrà salvato se resta in esecuzione.",
  "Recently killed scripts size": "Numero di script terminati da conservare",
  "The maximum number of recently killed scripts the game will keep.":
    "Numero massimo di script terminati di recente da conservare.",
  "Netscript log size": "Dimensione dei log Netscript",
  "The maximum number of lines a script's logs can hold. Setting this too high can cause the game to use a lot of memory if you have many scripts running.":
    "Numero massimo di righe nei log di uno script. Un valore troppo alto può aumentare molto l'uso di memoria se sono in esecuzione molti script.",
  "Netscript port size": "Capacità delle porte Netscript",
  "The maximum number of entries that can be written to a port using Netscript's write() function. Setting this too high can cause the game to use a lot of memory.":
    "Numero massimo di elementi scrivibili su una porta tramite la funzione Netscript write(). Un valore troppo alto può aumentare l'uso di memoria.",
  "Terminal capacity": "Capacità del Terminale",
  "The maximum number of entries that can be written to the terminal. Setting this too high can cause the game to use a lot of memory.":
    "Numero massimo di righe visualizzate nel Terminale. Un valore troppo alto può aumentare l'uso di memoria.",
  "Autosave interval (s)": "Intervallo di salvataggio automatico (s)",
  "The time (in seconds) between each autosave. Set to 0 to disable autosave.":
    "Intervallo in secondi tra i salvataggi automatici. Imposta 0 per disattivarli.",
  "Tail render interval (ms)": "Intervallo di aggiornamento delle finestre tail (ms)",
  "The minimum number of milliseconds between tail rerenders. Setting this too low can result in poor performance if you have many tail windows open.":
    "Intervallo minimo in millisecondi tra gli aggiornamenti delle finestre tail. Un valore troppo basso può ridurre le prestazioni se molte finestre sono aperte.",
  "Suppress Auto-Save Game Toast": "Nascondi la notifica di salvataggio automatico",
  'If this is set, there will be no "Game Saved!" toast appearing after an auto-save.':
    'Se attivata, dopo un salvataggio automatico non verrà mostrata la notifica "Game Saved!".',
  "Suppress Auto-Save Disabled Warning": "Nascondi l'avviso di salvataggio automatico disattivato",
  "If this is set, there will be no warning triggered when auto-save is disabled (at 0).":
    "Se attivata, non verrà mostrato l'avviso quando il salvataggio automatico è disattivato (valore 0).",
  "Are you sure you want to disable the reminder?": "Vuoi davvero disattivare il promemoria?",
  "Enable save data backup reminder": "Attiva il promemoria per il backup dei salvataggi",
  "If disabled, we will not remind you to back up your save data.":
    "Se disattivata, non ti verrà ricordato di fare il backup dei salvataggi.",
  "Save game on file save": "Salva la partita quando salvi un file",
  "Save your game any time a file is saved in the script editor.":
    "Salva la partita ogni volta che salvi un file nell'editor di script.",
  "Exclude Running Scripts from Save": "Escludi gli script in esecuzione dal salvataggio",
  'If this is set, the save file will exclude all running scripts. This is only useful if your save is lagging a lot. You\'ll have to restart your script every time you launch the game, possibly by using the "autoexec" option.':
    'Se attivata, il salvataggio non includerà gli script in esecuzione. È utile solo se la partita è molto lenta. Dovrai riavviare gli script a ogni avvio, eventualmente usando l\'opzione "autoexec".',
  "Suppress story messages": "Nascondi i messaggi narrativi",
  "If this is set, then any messages you receive will not appear as popups on the screen. They will still get sent to your home computer as '.msg' files and can be viewed with the 'cat' Terminal command.":
    "Se attivata, i messaggi ricevuti non appariranno in finestre popup. Verranno comunque salvati sul computer home come file '.msg' e potrai leggerli con il comando Terminale 'cat'.",
  "Suppress faction invites": "Nascondi gli inviti delle fazioni",
  "If this is set, then any faction invites you receive will not appear as popups on the screen. Your outstanding faction invites can be viewed in the 'Factions' page.":
    "Se attivata, gli inviti delle fazioni non appariranno in finestre popup. Potrai consultarli nella pagina 'Factions'.",
  "Suppress travel confirmations": "Nascondi le conferme di viaggio",
  "If this is set, the confirmation message before traveling will not show up. You will automatically be deducted the travel cost as soon as you click.":
    "Se attivata, non verrà mostrato il messaggio di conferma prima di un viaggio. Il costo verrà addebitato appena selezioni la destinazione.",
  "Suppress augmentations confirmation": "Nascondi la conferma di acquisto delle Augmentation",
  "If this is set, the confirmation message before buying augmentation will not show up.":
    "Se attivata, non verrà mostrato il messaggio di conferma prima dell'acquisto di un'Augmentation.",
  "Suppress TIX messages": "Nascondi i messaggi TIX",
  "If this is set, the stock market will never create any popup.":
    "Se attivata, il mercato azionario non mostrerà popup.",
  "Suppress error modals": "Nascondi le finestre degli errori",
  'If this is set, script errors will never create any popups. The errors can still be seen on the "Recent Errors" tab in the Active Scripts page.':
    'Se attivata, gli errori degli script non verranno mostrati in popup. Potrai comunque consultarli nella scheda "Errori recenti" della pagina Active Scripts.',
  "Suppress pop-ups on game start": "Nascondi i popup all'avvio del gioco",
  "If this is set, the offline progress summary will not be shown when the game loads, and work in progress will continue unfocused instead of opening the work page. This also hides the dev branch info pop-up for those using a beta build, as well as several pop-ups that only occur deep in endgame.":
    "Se attivata, all'avvio non verrà mostrato il riepilogo dei progressi offline e il lavoro in corso continuerà in background senza aprire la relativa pagina. Verranno nascosti anche gli avvisi del ramo di sviluppo e alcuni popup dell'endgame.",
  "Suppress bladeburner popup": "Nascondi i popup di Bladeburner",
  "If this is set, then having your Bladeburner actions interrupted by being busy with something else will not display a popup message.":
    "Se attivata, l'interruzione di un'azione Bladeburner perché stai facendo altro non mostrerà un popup.",
  "Disable hotkeys": "Disabilita le scorciatoie da tastiera",
  'If this is set, then most hotkeys (keyboard shortcuts) in the game are disabled. This includes Terminal commands, hotkeys to navigate between different parts of the game, and the "Save and Close (Ctrl + b)" hotkey in the Text Editor.':
    'Se attivata, la maggior parte delle scorciatoie da tastiera del gioco viene disabilitata. Sono incluse quelle del Terminale, della navigazione e "Save and Close (Ctrl + b)" nell\'editor di testo.',
  "Enable bash hotkeys": "Abilita le scorciatoie Bash",
  "Improved Bash emulation mode. Setting this to 1 enables several new Terminal shortcuts and features that more closely resemble a real Bash-style shell. Note that when this mode is enabled, the default browser shortcuts are overridden by the new Bash shortcuts.":
    "Modalità di emulazione Bash avanzata. Attivandola, il Terminale offre nuove scorciatoie e funzioni simili a una shell Bash reale. Le scorciatoie Bash sostituiranno quelle predefinite del browser.",
  "Enable terminal history search with arrow keys": "Cerca nella cronologia del Terminale con le frecce",
  "If there is user-entered text in the terminal, using the up arrow will search through the terminal history for previous commands that start with the current text, instead of navigating to the most recent history item. Search results can be executed immediately via 'enter', or autofilled into the terminal with 'tab'.":
    "Se nel Terminale è stato digitato del testo, la freccia su cercherà nella cronologia i comandi che iniziano con quel testo, invece di passare alla voce più recente. Puoi eseguire un risultato con 'enter' o completarlo nel Terminale con 'tab'.",
  "Enable Vim as default editor": "Usa Vim come editor predefinito",
  "This setting is only used when opening a file through ways that do not determine the editor mode. Using 'nano' or 'vim' will set the editor mode for the specified files, while 'ls' will open the file using the the value from this setting.":
    "Questa impostazione viene usata quando il metodo di apertura non specifica l'editor. I comandi 'nano' e 'vim' impostano l'editor per i file indicati, mentre 'ls' usa il valore di questa opzione.",
  "Sync Steam achievements": "Sincronizza gli obiettivi di Steam",
  "This setting is only used in the Steam app. If this setting is enabled, the game will automatically sync your unlocked Steam achievements to Steam Cloud.":
    "Questa impostazione è disponibile solo nell'app Steam. Se attivata, gli obiettivi sbloccati verranno sincronizzati automaticamente con Steam Cloud.",
  "These settings control the Remote API for Bitburner. This is typically used to write scripts using an external text editor and then upload files to the home server.":
    "Queste impostazioni controllano la Remote API di Bitburner, usata in genere per scrivere script con un editor esterno e caricare i file sul server home.",
  Documentation: "Documentazione",
  Cancel: "Annulla",
  "This hostname is used to connect to a Remote API, please ensure that it matches with your Remote API hostname.":
    "Questo nome host viene usato per connettersi alla Remote API. Assicurati che corrisponda al nome host della tua Remote API.",
  "If you use IPv6, you need to wrap it in square brackets. For example: [::1]":
    "Con IPv6, racchiudi l'indirizzo tra parentesi quadre. Per esempio: [::1]",
  "Default: localhost.": "Valore predefinito: localhost.",
  "Hostname:": "Nome host:",
  "This port number is used to connect to the Remote API. Please ensure that it matches with your Remote API server port.":
    "Questa porta viene usata per connettersi alla Remote API. Assicurati che corrisponda alla porta del server Remote API.",
  "The value must be in the range of [0, 65535]. Set it to 0 to disable the feature.":
    "Il valore deve essere compreso tra 0 e 65535. Imposta 0 per disattivare la funzione.",
  Port: "Porta",
  "If a connection attempt fails or the current connection is closed unexpectedly, Bitburner will automatically reconnect after this delay.":
    "Se un tentativo di connessione fallisce o la connessione viene chiusa inaspettatamente, Bitburner tenterà di riconnettersi dopo questo intervallo.",
  "Note that Bitburner will NOT automatically reconnect if you intentionally disconnect.":
    "Bitburner NON tenterà di riconnettersi automaticamente se interrompi volontariamente la connessione.",
  "The value must be in seconds. Set it to 0 to disable the feature.":
    "Il valore è espresso in secondi. Imposta 0 per disattivare la funzione.",
  "Reconnection delay:": "Intervallo di riconnessione:",
  "Use wss": "Usa wss",
  "Use wss instead of ws when connecting to RFA clients.": "Usa wss invece di ws per connetterti ai client RFA.",
  Connect: "Connetti",
  Disconnect: "Disconnetti",
  Online: "Online",
  Offline: "Offline",
  Reconnecting: "Riconnessione in corso",
  Connecting: "Connessione in corso",
  "Click to disconnect": "Fai clic per disconnettere",
  "Click to connect": "Fai clic per connettere",
  "Click to go to the option page": "Fai clic per aprire la pagina delle opzioni",
  "Click to try to connect immediately without waiting": "Fai clic per tentare subito la connessione",
  "No script will be auto-launched": "Nessuno script verrà avviato automaticamente",
  "Invalid reconnection delay": "Intervallo di riconnessione non valido",
  "Offline for": "Sei rimasto offline per",
  "While you were offline:": "Durante la tua assenza:",
  "Your scripts generated": "I tuoi script hanno prodotto",
  "Your Hacknet Nodes generated": "I tuoi nodi Hacknet hanno prodotto",
  hashes: "hash",
  "You gained": "Hai ottenuto",
  "reputation divided amongst your factions": "di reputazione, suddivisa tra le tue fazioni",
  "Remote API status": "Stato della Remote API",
  "Press the key you would like to use": "Premi il tasto che vuoi assegnare",
  "No conflicts detected": "Nessun conflitto rilevato",
  "Conflicts: ": "Conflitti: ",
  "Common hotkeys": "Scorciatoie comuni",
  "Bash hotkeys": "Scorciatoie Bash",
  "Endgame content": "Contenuti endgame",
  Clear: "Cancella",
  Default: "Predefinito",
  OK: "OK",
  "How to use": "Come si usa",
  'You can assign up to 2 key combinations per "action". If a key combination is assigned to many actions, pressing that key combination will perform all those actions.':
    'Puoi assegnare fino a 2 combinazioni di tasti per ogni "azione". Se una combinazione è assegnata a più azioni, premendola le eseguirai tutte.',
  'Some key combinations cannot be used. Your OS and browsers usually have some built-in key bindings that cannot be overridden. For example, on Windows, Windows+R always opens the "Run" dialog.':
    'Alcune combinazioni non sono utilizzabili. Il sistema operativo e il browser hanno scorciatoie integrate che non possono essere sostituite. Per esempio, su Windows, Windows+R apre sempre la finestra "Run".',
  'When you set up key bindings, the list of conflicts may contain "Endgame content". It means that the key combination is currently used for features that you have not unlocked.':
    'Quando configuri le scorciatoie, tra i conflitti potrebbe comparire "Endgame content": significa che la combinazione è usata da funzioni che non hai ancora sbloccato.',
  'On non-Apple keyboards, the "Windows" key (other names: win, start, super, meta, etc.) is shown as ⊞. On Apple keyboards, the command key is shown as ⌘.':
    'Sulle tastiere non Apple, il tasto "Windows" (chiamato anche win, start, super, meta e simili) è indicato con ⊞. Sulle tastiere Apple, il tasto command è indicato con ⌘.',
  "Use engineering notation instead of scientific notation for exponential form":
    "Usa la notazione ingegneristica invece della notazione scientifica per i numeri esponenziali",
  "If this is set, numbers displayed in exponential form will use engineering notation instead of scientific notation.":
    "Se attivata, i numeri in forma esponenziale useranno la notazione ingegneristica invece di quella scientifica.",
  "Use exponential form instead of suffixed form": "Usa la forma esponenziale invece delle abbreviazioni",
  "If this is set, suffixed form will not be used, and numbers that would have been suffixed will be displayed with exponential form instead.":
    "Se attivata, i numeri non useranno le abbreviazioni e saranno mostrati in forma esponenziale.",
  "Hide thousands separator": "Nascondi il separatore delle migliaia",
  "If this is set, thousands separators will not be displayed.":
    "Se attivata, il separatore delle migliaia non verrà mostrato.",
  "Fractional Digits": "Cifre decimali",
  "The default number of decimal places to display on small numbers. Default value: 3":
    "Numero predefinito di cifre decimali per i numeri piccoli. Valore predefinito: 3",
  "Hide trailing fractional zeroes for decimals": "Nascondi gli zeri finali dei decimali",
  "If this is set, zeroes at the end of a fractional part of a decimal will not be displayed.":
    "Se attivata, gli zeri alla fine della parte decimale non verranno mostrati.",
  "Use GiB instead of GB": "Usa GiB invece di GB",
  "If this is set all references to memory will use GiB instead of GB, in accordance with IEC 60027-2.":
    "Se attivata, tutte le indicazioni della memoria useranno GiB invece di GB, secondo lo standard IEC 60027-2.",
  "Locale:": "Impostazioni locali:",
  "Currency Symbol:": "Simbolo della valuta:",
  "Move the currency symbol to be after the value": "Sposta il simbolo della valuta dopo il valore",
  "If enabled, the currency symbol appears after the number (e.g., 100€ instead of €100)":
    "Se attivata, il simbolo della valuta appare dopo il numero (ad esempio 100€ invece di €100).",
  "Disable ASCII art": "Disabilita l'arte ASCII",
  "If this is set, ASCII art for UI elements will be disabled. This setting does not affect ASCII art in the description of factions.":
    "Se attivata, l'arte ASCII degli elementi dell'interfaccia verrà disabilitata. L'impostazione non influisce sull'arte ASCII nelle descrizioni delle fazioni.",
  "Disable text effects": "Disabilita gli effetti di testo",
  "If this is set, text effects will not be displayed. This can help if text is difficult to read in certain areas.":
    "Se attivata, gli effetti di testo non verranno mostrati. Può essere utile se il testo è difficile da leggere in alcune schermate.",
  "Disable Overview Progress Bars": "Disabilita le barre di avanzamento del riepilogo",
  "If this is set, progress bars in the character overview will be hidden.":
    "Se attivata, le barre di avanzamento nel riepilogo del personaggio verranno nascoste.",
  "Show all intermediary time units, even when null.":
    "Mostra tutte le unità di tempo intermedie, anche se pari a zero.",
  "Example: 1 hour 13 seconds becomes 1 hour 0 minutes 13 seconds.":
    "Esempio: 1 ora e 13 secondi diventa 1 ora, 0 minuti e 13 secondi.",
  "Terminal commands and log entries will be timestamped. See https://date-fns.org/docs/Getting-Started/":
    "I comandi del Terminale e le voci dei log mostreranno la data e l'ora. Consulta https://date-fns.org/docs/Getting-Started/",
  "Timestamp format:": "Formato data e ora:",
  "Example timestamp: ": "Esempio di data e ora: ",
  "no timestamp": "nessuna data e ora",
  "IPvGO Subnet Search": "Ricerca subnet IPvGO",
  "Opponent Faction: ": "Fazione avversaria: ",
  "Subnet size: ": "Dimensione della subnet: ",
  "Faction subnet bonus:": "Bonus subnet della fazione:",
  "Search for Subnet": "Cerca subnet",
  "How to Play": "Come si gioca",
  "increased hacknet production": "aumento della produzione Hacknet",
  "crime success rate": "probabilità di successo dei crimini",
  "hack power": "potenza di hack",
  "strength, defense, dexterity, and agility levels": "livelli di forza, difesa, destrezza e agilità",
  "reputation gain": "guadagno di reputazione",
  "faster hack(), grow(), and weaken()": "hack(), grow() e weaken() più veloci",
  "hacking level": "livello di hacking",
  "Practice Board": "Tavola di allenamento",
  "Easy AI": "IA facile",
  "Spread AI": "IA espansiva",
  "Aggro AI": "IA aggressiva",
  "Martial AI": "IA marziale",
  "Mid AI": "IA intermedia",
  "Hard AI": "IA difficile",
  none: "Nessuna",
  "Trade for": "Scambia per",
  "Sell for": "Vendi per",
  Quit: "Esci",
  Idle: "Inattivo",
  "Work for Company": "Lavora per un'azienda",
  "Work for Faction": "Lavora per una fazione",
  "Commit Crime": "Commetti un crimine",
  "Take University Course": "Segui un corso universitario",
  "Workout at Gym": "Allenati in palestra",
  "Perform Bladeburner Actions": "Svolgi azioni Bladeburner",
  "Shock Recovery": "Recupera dallo shock",
  Synchronize: "Sincronizzati",
  "Hacking Contracts": "Contratti di hacking",
  "Field Work": "Lavoro sul campo",
  "Security Work": "Lavoro di sicurezza",
  "Computer Science": "Informatica",
  "Data Structures": "Strutture dati",
  Networks: "Reti",
  Algorithms: "Algoritmi",
  Management: "Gestione",
  Leadership: "Leadership",
  "Train Strength": "Allena la forza",
  "Train Defense": "Allena la difesa",
  "Train Dexterity": "Allena la destrezza",
  "Train Agility": "Allena l'agilità",
  "No university available in city!": "Nessuna università disponibile in questa città.",
  "No gym available in city!": "Nessuna palestra disponibile in questa città.",
  Unassigned: "Non assegnato",
  Ransomware: "Ransomware",
  Phishing: "Phishing",
  "Identity Theft": "Furto d'identità",
  "DDoS Attacks": "Attacchi DDoS",
  "Plant Virus": "Diffondi un virus",
  "Fraud & Counterfeiting": "Frode e contraffazione",
  "Money Laundering": "Riciclaggio di denaro",
  Cyberterrorism: "Cyberterrorismo",
  "Ethical Hacking": "Hacking etico",
  "Mug People": "Rapina i passanti",
  "Deal Drugs": "Spaccia droga",
  "Strongarm Civilians": "Intimidisci i civili",
  "Run a Con": "Organizza una truffa",
  "Armed Robbery": "Rapina a mano armata",
  "Traffick Illegal Arms": "Traffica armi illegali",
  "Threaten & Blackmail": "Minaccia e ricatta",
  "Human Trafficking": "Traffico di esseri umani",
  Terrorism: "Terrorismo",
  "Vigilante Justice": "Giustizia da vigilante",
  "Train Combat": "Allenati nel combattimento",
  "Train Hacking": "Allenati nell'hacking",
  "Train Charisma": "Allena il carisma",
  "Territory Warfare": "Conquista del territorio",
  Weapons: "Armi",
  Armor: "Armature",
  Vehicles: "Veicoli",
  Rootkits: "Rootkit",
  "All upgrades owned!": "Hai già tutti i potenziamenti!",
  "Purchased Upgrades: ": "Potenziamenti acquistati: ",
  "Discount: ": "Sconto: ",
  "Filter by member name": "Filtra per nome del membro",
  None: "Nessuno",
  Delete: "Elimina",
  remaining: "rimanenti",
  "power: ": "potenza: ",
  "+x% faster hack(), grow(), and weaken()": "+x% alla velocità di hack(), grow() e weaken()",
  "+x% hack() power": "+x% alla potenza di hack()",
  "+x% grow() power": "+x% alla potenza di grow()",
  "+x% hacking experience and skill level": "+x% all'esperienza e al livello di hacking",
  "+x% strength experience and skill level": "+x% all'esperienza e al livello di forza",
  "+x% defense experience and skill level": "+x% all'esperienza e al livello di difesa",
  "+x% dexterity experience and skill level": "+x% all'esperienza e al livello di destrezza",
  "+x% agility experience and skill level": "+x% all'esperienza e al livello di agilità",
  "+x% charisma experience and skill level": "+x% all'esperienza e al livello di carisma",
  "+x% hacknet production": "+x% alla produzione Hacknet",
  "-x% cheaper hacknet costs": "-x% ai costi Hacknet",
  "+x% reputation from factions and companies": "+x% alla reputazione ottenuta da fazioni e aziende",
  "+x% work money": "+x% ai guadagni dal lavoro",
  "+x% crime money and success chance": "+x% ai guadagni e alla probabilità di successo dei crimini",
  "+x% bladeburner stats (max stamina, stamina gain, Field Analysis effectiveness, action success chance)":
    "+x% alle statistiche Bladeburner (resistenza massima, recupero della resistenza, efficacia dell'analisi sul campo e probabilità di successo delle azioni)",
  "adjacent fragment power": "potenza dei frammenti adiacenti",
  power: "potenza",
  "Buy MAX": "Compra MAX",
  Sell: "Vendi",
  "Sell ALL": "Vendi tutto",
  "Quantity (Shares)": "Quantità (azioni)",
  "Market Order": "Ordine a mercato",
  "Limit Order": "Ordine limite",
  "Stop Order": "Ordine stop",
  price: "prezzo",
  "Enter the price for your Limit Order": "Inserisci il prezzo per l'ordine limite",
  "Place Buy Limit Order": "Invia ordine limite di acquisto",
  "Place Sell Limit Order": "Invia ordine limite di vendita",
  "Enter the price for your Stop Order": "Inserisci il prezzo per l'ordine stop",
  "Place Buy Stop Order": "Invia ordine stop di acquisto",
  "Place Sell Stop Order": "Invia ordine stop di vendita",
  "Water Utilities": "Servizi idrici",
  Agriculture: "Agricoltura",
  Fishing: "Pesca",
  Mining: "Estrazione mineraria",
  Refinery: "Raffineria",
  Restaurant: "Ristorante",
  Tobacco: "Tabacco",
  Chemical: "Industria chimica",
  Pharmaceutical: "Industria farmaceutica",
  "Computer Hardware": "Hardware informatico",
  Robotics: "Robotica",
  Software: "Software",
  Healthcare: "Assistenza sanitaria",
  "Real Estate": "Immobiliare",
  Expand: "Espandi",
  Yes: "Sì",
  Confirm: "Conferma",
};

export function translateMenuText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  const translation = menuTranslations[english];
  if (translation !== undefined) return translation;
  const invalidScriptName = english.match(/^"(.+)" is invalid for a script name \(maybe missing suffix\?\)$/);
  if (invalidScriptName) {
    return `"${invalidScriptName[1]}" non è un nome valido per uno script (forse manca l'estensione?)`;
  }
  const scriptDoesNotExist = english.match(/^(.+) does not exist!$/);
  if (scriptDoesNotExist) return `${scriptDoesNotExist[1]} non esiste!`;
  const scriptHasErrors = english.match(/^(.+) has errors!$/);
  if (scriptHasErrors) return `${scriptHasErrors[1]} contiene errori!`;
  const scriptCostWarning = english.match(/^(.+) costs (.+), you might only have (.+) on home!$/);
  if (scriptCostWarning) {
    return `${scriptCostWarning[1]} richiede ${scriptCostWarning[2]}, ma su home potresti avere solo ${scriptCostWarning[3]}!`;
  }
  const scriptCost = english.match(/^(.+) costs (.+)$/);
  if (scriptCost) return `${scriptCost[1]} richiede ${scriptCost[2]}`;
  return english;
}

export function useMenuTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);
  return useCallback((english: string) => translateMenuText(english, language), [language]);
}
