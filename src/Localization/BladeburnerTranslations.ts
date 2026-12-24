import { useCallback, useEffect, useState } from "react";
import {
  BladeburnerBlackOpName,
  BladeburnerContractName,
  BladeburnerGeneralActionName,
  BladeburnerOperationName,
  BladeburnerSkillName,
} from "../Bladeburner/Enums";
import { CityName, FactionName, LocationName } from "@enums";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const bladeburnerTextTranslations: Record<string, string> = {
  General: "Generale",
  Contracts: "Contratti",
  Operations: "Operazioni",
  BlackOps: "Black Ops",
  Skills: "Abilità",
  Travel: "Viaggia",
  Faction: "Fazione",
  "Bladeburner Console": "Console Bladeburner",
  "Type 'help' to see console commands": "Digita 'help' per visualizzare i comandi della console",
  "Skills: ": "Abilità: ",
  "Effects: ": "Effetti: ",
  "Rank 25 required.": "È richiesto un grado pari almeno a 25.",
  "Your rank within the Bladeburner division.": "Il tuo grado nella divisione Bladeburner.",
  "Rank:": "Grado:",
  "Stamina:": "Resistenza:",
  "Stamina Penalty:": "Penalità alla resistenza:",
  "Team Size:": "Dimensione della squadra:",
  "Team Members Lost:": "Membri della squadra persi:",
  "Num Times Hospitalized:": "Ricoveri ospedalieri:",
  "Money Lost From Hospitalizations:": "Denaro perso per i ricoveri:",
  "Current City:": "Città attuale:",
  "Est. Synthoid Population:": "Popolazione Synthoid stimata:",
  "Synthoid Communities:": "Comunità Synthoid:",
  "City Chaos:": "Caos in città:",
  "Bonus time:": "Tempo bonus:",
  "Aug. Success Chance mult:": "Moltiplicatore probabilità di successo delle Augmentation:",
  "Aug. Max Stamina mult:": "Moltiplicatore resistenza massima delle Augmentation:",
  "Aug. Stamina Gain mult:": "Moltiplicatore recupero resistenza delle Augmentation:",
  "Aug. Field Analysis effectiveness mult:": "Moltiplicatore efficacia analisi sul campo delle Augmentation:",
  low: "bassa",
  "extremely low": "estremamente bassa",
  high: "alto",
  "extremely high": "estremamente alto",
  "Performing actions will use up your stamina.\n\nYour max stamina is determined primarily by your agility stat.\n\nYour stamina gain rate is determined by both your agility and your max stamina. Higher max stamina leads to a higher gain rate.\n\nOnce your stamina falls below 50% of its max value, it begins to negatively affect the success rate of your contracts/operations. This penalty is shown in the overview panel. If the penalty is 15%, then this means your success rate would be multiplied by 85% (100 - 15).\n\nYour max stamina and stamina gain rate can also be increased by training, or through skills and Augmentation upgrades.":
    "Le azioni consumano resistenza.\n\nLa resistenza massima dipende soprattutto dall'agilità.\n\nLa velocità di recupero dipende sia dall'agilità sia dalla resistenza massima: più quest'ultima è alta, più velocemente recuperi.\n\nQuando la resistenza scende sotto il 50% del massimo, riduce la probabilità di successo di contratti e operazioni. La penalità è mostrata nel riepilogo: una penalità del 15% moltiplica la probabilità per 85% (100 - 15).\n\nPuoi aumentare la resistenza massima e la velocità di recupero allenandoti o migliorando abilità e Augmentation.",
  "This is your Bladeburner division's estimate of how many Synthoids exist in your current city. An accurate population estimate increases success rate estimates.":
    "È la stima della divisione Bladeburner del numero di Synthoid presenti nella città attuale. Una stima accurata rende più precise le probabilità di successo.",
  "You should be careful with actions that decrease Synthoid population by percentage. Those actions can kill a large number of Synthoids in a short amount of time. Low population count decreases the success chance of most actions. If the population count is too low, you will need to move to another city.":
    "Fai attenzione alle azioni che riducono la popolazione Synthoid in percentuale: possono ucciderne molti in poco tempo. Una popolazione ridotta abbassa le probabilità di successo della maggior parte delle azioni. Se è troppo bassa, dovrai spostarti in un'altra città.",
  "The intelligence agency notifies us that Synthoid population is":
    "L'agenzia d'intelligence segnala che la popolazione Synthoid è",
  "This is your Bladeburner division's estimate of how many Synthoid communities exist in your current city.":
    "È la stima della divisione Bladeburner del numero di comunità Synthoid presenti nella città attuale.",
  "Tensions and conflicts between humans and Synthoids increase the city's chaos level. High chaos level makes contracts and operations harder.":
    "Le tensioni e i conflitti tra umani e Synthoid aumentano il livello di caos della città. Un caos elevato rende più difficili contratti e operazioni.",
  "Chaos level is": "Il livello di caos è",
  "You gain bonus time while offline or when the game is inactive (e.g. when the tab is throttled by browser). Bonus time makes the Bladeburner mechanic progress faster, up to 5x the normal speed.":
    "Accumuli tempo bonus quando sei offline o il gioco è inattivo (per esempio, se il browser limita la scheda). Il tempo bonus accelera Bladeburner fino a 5 volte la velocità normale.",
  "These are generic actions that will assist you in your Bladeburner duties.":
    "Queste azioni generiche ti aiuteranno nei compiti Bladeburner.",
  "Complete contracts in order to increase your Bladeburner rank and earn money. Failing a contract will cause you to lose HP, which can lead to hospitalization.\n\nYou can unlock higher-level contracts by successfully completing them. Higher-level contracts are more difficult, but grant more rank, experience, and money.":
    "Completa i contratti per aumentare il tuo grado Bladeburner e guadagnare denaro. Se fallisci un contratto perderai HP e potresti finire in ospedale.\n\nPuoi sbloccare contratti di livello superiore completandoli con successo. Sono più difficili, ma forniscono più grado, esperienza e denaro.",
  "Carry out operations for the Bladeburner division. Failing an operation will reduce your Bladeburner rank. It will also cause you to lose HP, which can lead to hospitalization. In general, operations are harder and more punishing than contracts, but are also more rewarding.\n\nOperations can affect the chaos level and Synthoid population of your current city. The exact effects vary between different Operations.\n\nFor operations, you can use a team. You must first recruit team members. Having a larger team will improve your chances of success.\n\nYou can unlock higher-level operations by successfully completing them. Higher-level operations are more difficult, but grant more rank and experience.":
    "Svolgi operazioni per la divisione Bladeburner. Fallire un'operazione riduce il tuo grado Bladeburner e ti fa perdere HP, con il rischio di ricovero. In genere le operazioni sono più difficili e rischiose dei contratti, ma offrono ricompense maggiori.\n\nLe operazioni possono modificare il caos e la popolazione Synthoid della città attuale. Gli effetti variano da un'operazione all'altra.\n\nPer le operazioni puoi usare una squadra, ma devi prima reclutare dei membri. Una squadra più numerosa aumenta le probabilità di successo.\n\nPuoi sbloccare operazioni di livello superiore completandole con successo. Sono più difficili, ma forniscono più grado ed esperienza.",
  "Black Operations (Black Ops) are special, one-time covert operations. Each Black Op is unlocked by completing the one before it.\n\nYour ultimate goal to climb through the ranks of Bladeburners is to complete all of the Black Ops.\n\nLike normal operations, you may use a team for Black Ops. Failing a Black Op will incur heavy HP and rank losses. Black Ops success is significantly affected by combat stats. Many Ops benefit from Hacking skill. Unaffected by Charisma.":
    "Le Black Operations (Black Ops) sono missioni segrete speciali, ciascuna eseguibile una sola volta. Ogni Black Op si sblocca completando quella precedente.\n\nPer raggiungere il vertice della divisione Bladeburner devi completarle tutte.\n\nCome per le normali operazioni, puoi impiegare una squadra. Fallire una Black Op comporta gravi perdite di HP e di grado. Il successo dipende molto dalle statistiche di combattimento; molte operazioni beneficiano dell'hacking. Il carisma non ha effetto.",
  "Black Operations (Black Ops) are special, one-time covert operations. Each Black Op is unlocked by completing the one before it.":
    "Le Black Operations (Black Ops) sono missioni segrete speciali, ciascuna eseguibile una sola volta. Ogni Black Op si sblocca completando quella precedente.",
  "Like normal operations, you may use a team for Black Ops. Failing a Black Op will incur heavy HP and rank losses. Black Ops success is significantly affected by combat stats. Many Ops benefit from Hacking skill. Unaffected by Charisma.":
    "Come per le normali operazioni, puoi impiegare una squadra. Fallire una Black Op comporta gravi perdite di HP e di grado. Il successo dipende molto dalle statistiche di combattimento; molte operazioni beneficiano dell'hacking. Il carisma non ha effetto.",
  "Destroy w0r1d_d43m0n": "Distruggi w0r1d_d43m0n",
  "Skill Points:": "Punti abilità:",
  "You will gain one skill point every": "Otterrai un punto abilità ogni",
  "ranks.": "gradi.",
  "Note that when upgrading a skill, the benefit for that skill is additive. However, the effects of different skills with each other is multiplicative.":
    "Il beneficio di ogni livello acquistato in una singola abilità è additivo; gli effetti di abilità diverse tra loro, invece, si moltiplicano.",
  "MAX LEVEL": "LIVELLO MASSIMO",
  "Skill Points required:": "Punti abilità richiesti:",
  "Estimated success chance:": "Probabilità di successo stimata:",
  "Time Required:": "Tempo richiesto:",
  "Contracts remaining:": "Contratti rimanenti:",
  "Operations remaining:": "Operazioni rimanenti:",
  "Successes:": "Successi:",
  "Failures:": "Fallimenti:",
  "Required Rank:": "Grado richiesto:",
  "Autolevel:": "Livello automatico:",
  "Automatically increase operation level when possible":
    "Aumenta automaticamente il livello dell'operazione quando possibile",
  Start: "Avvia",
  Stop: "Interrompi",
  "Set Team Size": "Imposta dimensione squadra",
  "(Curr Size:": "(Dimensione attuale:",
  "This action involves stealth": "Questa azione richiede furtività",
  "This action involves retirement": "Questa azione prevede l'eliminazione del bersaglio",
  "Travel to a different city for your Bladeburner activities. This does not cost any money. The city you are in for your Bladeburner duties does not affect your location in the game otherwise.":
    "Puoi spostarti in un'altra città per le attività Bladeburner senza spendere denaro. La città scelta per le missioni Bladeburner non modifica la tua posizione nel resto del gioco.",
  "Team size": "Dimensione squadra",
  Confirm: "Conferma",
  "Invalid value entered for number of Team Members (must be a non-negative integer)":
    "Numero di membri della squadra non valido (deve essere un intero non negativo).",
  "successes needed for next level": "successi necessari per il livello successivo",
  "Level:": "Livello:",
  "WARNING: changing the level will restart the Operation":
    "ATTENZIONE: modificare il livello farà ripartire l'operazione",
  "Remaining time:": "Tempo rimanente:",
  COMPLETED: "COMPLETATA",
  "IN PROGRESS -": "IN CORSO -",
  "Failed to enable automation. Actions were not set":
    "Impossibile attivare l'automazione: non hai impostato le azioni.",
  "Bladeburner automation enabled": "Automazione Bladeburner attivata.",
  "Bladeburner automation disabled": "Automazione Bladeburner disattivata.",
  "Your Bladeburner action was cancelled because your stamina hit 0":
    "L'azione Bladeburner è stata annullata perché la resistenza è scesa a 0.",
  "Your Bladeburner action was cancelled because you started doing something else.":
    "L'azione Bladeburner è stata annullata perché hai iniziato a fare qualcos'altro.",
  "Your automation was disabled as well. You will have to re-enable it through the Bladeburner console":
    "Anche l'automazione è stata disattivata. Dovrai riattivarla dalla console Bladeburner.",
  "Invalid console command": "Comando della console non valido.",
  "Already completed": "Già completata",
  "Insufficient rank": "Grado insufficiente",
  "Have not completed the previous Black Operation": "Non hai completato la Black Operation precedente",
  "Insufficient action count": "Numero di azioni insufficiente",
  "No Synthoid communities in current city": "Nessuna comunità Synthoid nella città attuale",
  "Success chance is affected by Charisma.": "La probabilità di successo dipende dal carisma.",
  "Affected by combat stats. Minor bonus from Charisma. Unaffected by Hacking skill.":
    "Dipende dalle statistiche di combattimento. Il carisma fornisce un bonus minore. L'hacking non ha effetto.",
  "Significantly affected by Dexterity and Agility. Minor bonus from combat stats and Charisma. Unaffected by Hacking skill.":
    "Dipende molto da destrezza e agilità. Le statistiche di combattimento e il carisma forniscono bonus minori. L'hacking non ha effetto.",
  "Significantly affected by Hacking skill and Charisma. Minor bonus from combat stats.":
    "Dipende molto da hacking e carisma. Le statistiche di combattimento forniscono bonus minori.",
  "Affected by Hacking skill, Dexterity, Agility and Charisma. Minor bonus from Defense and Strength.":
    "Dipende da hacking, destrezza, agilità e carisma. Difesa e forza forniscono bonus minori.",
  "Significantly affected by Hacking skill and Dexterity. Major bonus from Charisma. Minor bonus from combat stats.":
    "Dipende molto da hacking e destrezza. Il carisma fornisce un bonus elevato, le statistiche di combattimento bonus minori.",
  "Affected by combat stats. Minor bonus from Hacking skill. Unaffected by Charisma.":
    "Dipende dalle statistiche di combattimento. L'hacking fornisce un bonus minore. Il carisma non ha effetto.",
  "Significantly affected by Dexterity and Agility. Minor bonus from combat stats and Hacking skill. Unaffected by Charisma.":
    "Dipende molto da destrezza e agilità. Le statistiche di combattimento e l'hacking forniscono bonus minori. Il carisma non ha effetto.",
  "Success chance is affected by": "La probabilità di successo dipende da",
  "This action increases chaos of all cities by percentage.":
    "Questa azione aumenta in percentuale il caos di tutte le città.",
  "This action decreases population by percentage.": "Questa azione riduce in percentuale la popolazione.",
  "This action decreases population and increases chaos by percentage.":
    "Questa azione riduce in percentuale la popolazione e aumenta il caos.",
  "This action may increase chaos by percentage.": "Questa azione può aumentare in percentuale il caos.",
  "Use 'help [command]' to get more information about a particular Bladeburner console command.":
    "Usa 'help [command]' per ulteriori informazioni su un comando della console Bladeburner.",
  "    automate [var] [val] [hi/low] Configure simple automation for Bladeburner tasks":
    "    automate [var] [val] [hi/low] Configura l'automazione semplice delle attività Bladeburner",
  "    clear/cls                     Clear the console": "    clear/cls                     Pulisce la console",
  "    help [cmd]                    Display this help text, or help text for a specific command":
    "    help [cmd]                    Mostra questo aiuto o quello di un comando specifico",
  "    log [en/dis] [type]           Enable or disable logging for events and actions":
    "    log [en/dis] [type]           Attiva o disattiva i log di eventi e azioni",
  "    skill [action] [name]         Level or display info about your Bladeburner skills":
    "    skill [action] [name]         Migliora le abilità Bladeburner o ne mostra i dettagli",
  "    start [type] [name]           Start a Bladeburner action/task":
    "    start [type] [name]           Avvia un'azione o attività Bladeburner",
  "    stop                          Stops your current Bladeburner action/task":
    "    stop                          Interrompe l'azione o attività Bladeburner in corso",
  "A simple way to automate your Bladeburner actions. This console command can be used to automatically start an action when your stamina rises above a certain threshold, and automatically switch to another action when your stamina drops below another threshold.":
    "Questo comando automatizza le azioni Bladeburner: avvia un'azione quando la resistenza supera una soglia e passa a un'altra quando scende sotto un'altra soglia.",
  "    automate status - Check the current status of your automation and get a brief description of what it'll do":
    "    automate status - Mostra lo stato dell'automazione e una breve descrizione del suo funzionamento",
  "    automate en - Enable the automation feature": "    automate en - Attiva l'automazione",
  "    automate dis - Disable the automation feature": "    automate dis - Disattiva l'automazione",
  "There are four properties that must be set for this automation to work properly. Here is how to set them:":
    "Per funzionare correttamente, l'automazione richiede quattro parametri. Ecco come impostarli:",
  "Using the four console commands above will set the automation to perform Tracking contracts if your stamina is 100 or higher, and then switch to Field Analysis if your stamina drops below 50. Note that when setting the action, the name of the action is CASE-SENSITIVE. It must exactly match whatever the name is in the UI.":
    "I quattro comandi sopra impostano l'automazione per eseguire contratti Tracking con resistenza pari o superiore a 100 e passare a Field Analysis quando scende sotto 50. Il nome dell'azione distingue MAIUSCOLE e minuscole e deve corrispondere esattamente a quello mostrato nell'interfaccia.",
  "Clears the console": "Pulisce la console",
  "Running 'help' with no arguments displays the general help text, which lists all console commands and a brief description of what they do. A command can be specified to get more specific help text about that particular command. For example:":
    "Eseguendo 'help' senza argomenti viene mostrato l'elenco dei comandi della console con una breve descrizione. Puoi specificare un comando per visualizzarne l'aiuto dettagliato. Per esempio:",
  "will display specific information about using the automate console command":
    "mostrerà informazioni specifiche sull'uso del comando automate",
  "Enable or disable logging. By default, the results of completing actions such as contracts/operations are logged in the console. There are also random events that are logged in the console as well. The five categories of things that get logged are:":
    "Attiva o disattiva i log. Per impostazione predefinita, la console registra i risultati di contratti e operazioni, oltre agli eventi casuali. Le categorie registrabili sono cinque:",
  "The logging for these categories can be enabled or disabled like so:":
    "Puoi attivare o disattivare i log di queste categorie così:",
  "    log dis contracts - Disables logging that occurs when contracts are completed":
    "    log dis contracts - Disattiva i log dei contratti completati",
  "    log en contracts - Enables logging that occurs when contracts are completed":
    "    log en contracts - Attiva i log dei contratti completati",
  "    log dis events - Disables logging for Bladeburner random events":
    "    log dis events - Disattiva i log degli eventi casuali Bladeburner",
  "Logging can be universally enabled/disabled using the 'all' keyword:":
    "Puoi attivare o disattivare tutti i log usando la parola chiave 'all':",
  "Level or display information about your skills.": "Migliora le abilità o visualizzane le informazioni.",
  "To display information about all of your skills and your multipliers, use:":
    "Per visualizzare tutte le abilità e i relativi moltiplicatori, usa:",
  "To display information about a specific skill, specify the name of the skill afterwards. Note that the name of the skill is case-sensitive. Enter it exactly as seen in the UI. If the name of the skill has whitespace, enclose the name of the skill in double quotation marks:":
    "Per visualizzare una singola abilità, specificane il nome. Il nome distingue MAIUSCOLE e minuscole e deve corrispondere a quello mostrato nell'interfaccia. Se contiene spazi, racchiudilo tra virgolette doppie:",
  "This console command can also be used to level up skills:":
    "Puoi usare questo comando anche per aumentare il livello delle abilità:",
  "Start an action. An action is specified by its type and its name. The name is case-sensitive. It must appear exactly as it does in the UI. If the name of the action has whitespace, enclose it in double quotation marks. Valid action types include:":
    "Avvia un'azione specificandone il tipo e il nome. Il nome distingue MAIUSCOLE e minuscole e deve corrispondere a quello mostrato nell'interfaccia. Se contiene spazi, racchiudilo tra virgolette doppie. I tipi di azione validi sono:",
  "Examples:": "Esempi:",
  "Stop your current action and go idle.": "Interrompe l'azione in corso e torna inattivo.",
  "Invalid usage of 'start' console command: start [type] [name]":
    "Uso non valido del comando 'start': start [type] [name]",
  "Use 'help start' for more info": "Usa 'help start' per maggiori informazioni.",
  "Invalid usage of 'skill' console command: skill [action] [name]":
    "Uso non valido del comando 'skill': skill [action] [name]",
  "Starting this action will cancel grafting.\n\nAre you sure?":
    "Avviare questa azione interromperà il grafting.\n\nVuoi continuare?",
  "Your ultimate goal to climb through the ranks of": "Il tuo obiettivo finale per avanzare nei ranghi dei",
  "is to complete all of the Black Ops.": "è completare tutte le Black Ops.",
  "Enter the number of team members you want to take on this Op. If you don't have that many team members, then all your team members will be used.\n\nTeam members boost your success chance, but at a diminishing rate the more you bring along.\n\nNote that some team members are likely to be lost on each operation, even if you're successful.":
    "Scegli quanti membri della squadra portare in questa operazione. Se ne selezioni più di quanti ne possiedi, verranno usati tutti quelli disponibili.\n\nI membri aumentano la probabilità di successo, ma il beneficio marginale diminuisce con squadre più numerose.\n\nAlcuni membri potrebbero andare persi durante un'operazione anche in caso di successo.",
  "In the middle of the 21st century, OmniTek Incorporated advanced robot evolution ":
    "A metà del XXI secolo, OmniTek Incorporated fece progredire l'evoluzione dei robot ",
  "with their Synthoids (synthetic androids), a being virtually identical to a human.":
    "con i suoi Synthoid (androidi sintetici), esseri praticamente identici agli umani.",
  "Their sixth-generation Synthoids, called MK-VI, were stronger, faster, and more ":
    "I Synthoid di sesta generazione, chiamati MK-VI, erano più forti, veloci e ",
  "intelligent than humans. Many argued that the MK-VI Synthoids were the first ":
    "intelligenti degli umani. In molti sostenevano che i Synthoid MK-VI fossero la prima ",
  "example of sentient AI.": "IA senziente.",
  "Unfortunately, in 2070 a terrorist group called Ascendis Totalis hacked into ":
    "Purtroppo, nel 2070 un gruppo terroristico chiamato Ascendis Totalis si infiltrò nei sistemi di ",
  "OmniTek Incorporated and uploaded a rogue AI into their Synthoid manufacturing ":
    "OmniTek Incorporated e caricò un'IA ribelle negli impianti di produzione dei Synthoid ",
  "facilities.": "dell'azienda.",
  "The MK-VI Synthoids infected by the rogue AI turned hostile toward humanity, ":
    "I Synthoid MK-VI infettati dall'IA ribelle si rivoltarono contro l'umanità, ",
  "initiating the deadliest conflict in human history. This dark chapter is now known as ":
    "dando inizio al conflitto più letale della storia umana. Questo oscuro capitolo è noto come ",
  "the Synthoid Uprising.": "la Rivolta dei Synthoid.",
  "In the aftermath of the Uprising, further manufacturing of Synthoids with advanced ":
    "Dopo la Rivolta, fu vietata la produzione di Synthoid dotati di IA ",
  "AI was banned. MK-VI Synthoids that did not have the rogue Ascendis Totalis AI were":
    "avanzata. Ai Synthoid MK-VI privi dell'IA ribelle di Ascendis Totalis fu",
  "allowed to continue their existence.": "permesso di continuare a esistere.",
  "The Intelligence community believes that not all of the rogue MK-VI Synthoids from ":
    "I servizi d'intelligence ritengono che non tutti i Synthoid MK-VI ribelli della ",
  "the Uprising were found and destroyed, and that many of them are blending in as":
    "Rivolta siano stati trovati e distrutti, e che molti di loro vivano ",
  "normal humans in society today. As a result, many nations have created Bladeburners":
    "oggi nella società fingendosi normali umani. Per questo motivo, molte nazioni hanno creato divisioni Bladeburner",
  "divisions, special units tasked with investigating and dealing with Synthoid threats.":
    ", unità speciali incaricate di indagare e affrontare le minacce Synthoid.",
  "Use 'help skill' for more info": "Usa 'help skill' per maggiori informazioni.",
  "Invalid skill name (Note that it is case-sensitive):": "Nome abilità non valido (distingue MAIUSCOLE e minuscole):",
  "Invalid usage of log command: log [enable/disable] [action/event]":
    "Uso non valido del comando 'log': log [enable/disable] [action/event]",
  "Use 'help log' for more details and examples": "Usa 'help log' per dettagli ed esempi.",
  "Examples of valid action/event identifiers are: [general, contracts, ops, blackops, events]":
    "Esempi di identificatori validi per azioni ed eventi: [general, contracts, ops, blackops, events]",
  "Invalid use of 'automate' command: automate [var] [val] [hi/low]. Use 'help automate' for more info":
    "Uso non valido del comando 'automate': automate [var] [val] [hi/low]. Usa 'help automate' per maggiori informazioni.",
  "Automation:": "Automazione:",
  enabled: "attivata",
  disabled: "disattivata",
  "When your stamina drops to": "Quando la resistenza scende a",
  ". When your stamina recovers to": ". Quando la resistenza risale a",
  "Invalid value specified for stamina threshold (must be numeric):":
    "Valore non valido per la soglia di resistenza (deve essere numerico):",
  "Invalid General Action name specified:": "Nome dell'azione generale non valido:",
  "Invalid Contract name specified:": "Nome del contratto non valido:",
  "Invalid Operation name specified:": "Nome dell'operazione non valido:",
  "Invalid use of automate command.": "Uso non valido del comando automate.",
  "Invalid action/event type specified:": "Tipo di azione/evento non valido:",
  "Invalid action type / name specified: type:": "Tipo o nome dell'azione non valido: tipo:",
  ", name:": ", nome:",
  "Travel to the BitVerse": "Raggiungi il BitVerse",
  "Blade's Intuition": "Intuito di Blade",
  Cloak: "Occultamento",
  "Short-Circuit": "Cortocircuito",
  "Digital Observer": "Osservatore digitale",
  Tracer: "Tracciatore",
  Overclock: "Overclock",
  Reaper: "Mietitore",
  "Evasive System": "Sistema evasivo",
  Datamancer: "Datamante",
  "Cyber's Edge": "Vantaggio cyber",
  "Hands of Midas": "Mani di Mida",
  Hyperdrive: "Iperpropulsione",
  "Total Success Chance": "Probabilità totale di successo",
  "Stealth Success Chance": "Probabilità di successo furtivo",
  "Retirement Success Chance": "Probabilità di successo dell'eliminazione",
  "Contract Success Chance": "Probabilità di successo dei contratti",
  "Operation Success Chance": "Probabilità di successo delle operazioni",
  "Synthoid Data Estimate": "Stima dati Synthoid",
  "Action Time": "Durata dell'azione",
  "Effective Strength": "Forza effettiva",
  "Effective Defense": "Difesa effettiva",
  "Effective Dexterity": "Destrezza effettiva",
  "Effective Agility": "Agilità effettiva",
  "Effective Charisma": "Carisma effettivo",
  Stamina: "Resistenza",
  "Contract Money": "Denaro dai contratti",
  "Experience Gain": "Esperienza ottenuta",
};

const bladeburnerDescriptionTranslations: Partial<Record<string, string>> = {
  [BladeburnerGeneralActionName.Training]:
    "Migliora le tue abilità nel centro di addestramento specializzato della divisione Bladeburner. Otterrai esperienza in tutte le statistiche di combattimento e aumenterai la resistenza massima.",
  [BladeburnerGeneralActionName.FieldAnalysis]:
    "Raccogli e analizza dati sui Synthoid. Migliorerai le informazioni della divisione Bladeburner su posizioni e attività dei Synthoid. Completare l'azione rende più precisa la stima della popolazione Synthoid nella città attuale.\nNON richiede resistenza.",
  [BladeburnerGeneralActionName.Recruitment]:
    "Prova a reclutare membri per la squadra Bladeburner. Potranno aiutarti nelle operazioni.\nNON richiede resistenza.",
  [BladeburnerGeneralActionName.Diplomacy]:
    "Migliora i rapporti diplomatici con la popolazione Synthoid. Completare l'azione riduce il caos nella città attuale.\nNON richiede resistenza.",
  [BladeburnerGeneralActionName.HyperbolicRegen]:
    "Entra in stasi criogenica nella camera di rigenerazione ad alta tecnologia della divisione Bladeburner. Guarirai lentamente e recupererai una piccola quantità di resistenza.",
  [BladeburnerGeneralActionName.InciteViolence]:
    "Alimenta deliberatamente i disordini nella comunità Synthoid per ottenere un vantaggio politico. Verranno generati contratti e operazioni aggiuntivi, ma aumenterà il caos in tutte le città.\nNON richiede resistenza.",
  [BladeburnerContractName.Tracking]:
    "Individua e localizza i Synthoid. Questo contratto riguarda ESCLUSIVAMENTE ricognizione e raccolta di informazioni. NON ingaggiare il nemico. La furtività è fondamentale.\nCompletare il contratto migliora leggermente la stima della popolazione Synthoid nella città attuale.",
  [BladeburnerContractName.BountyHunter]:
    "Dai la caccia ai Synthoid ricercati e catturali vivi.\nCompletare il contratto riduce la popolazione Synthoid nella città attuale e ne aumenta il caos.",
  [BladeburnerContractName.Retirement]:
    "Dai la caccia ai Synthoid ribelli ed eliminali.\nCompletare il contratto riduce la popolazione Synthoid nella città attuale e ne aumenta il caos.",
  [BladeburnerOperationName.Investigation]:
    "Come agente sul campo, indaga e identifica popolazioni, spostamenti e operazioni Synthoid.\nLe indagini completate con successo rendono più precisi i dati sui Synthoid.\nLe indagini fallite NON causano perdita di HP.",
  [BladeburnerOperationName.Undercover]:
    "Svolgi operazioni sotto copertura per individuare comunità e organizzazioni Synthoid clandestine.\nLe operazioni sotto copertura completate con successo rendono più precisi i dati sui Synthoid.",
  [BladeburnerOperationName.Sting]:
    "Organizza un'operazione sotto copertura per attirare e catturare criminali Synthoid particolarmente noti.\nCompletare l'operazione aumenta il caos nella città attuale. Se ha successo, riduce la popolazione Synthoid.",
  [BladeburnerOperationName.Raid]:
    "Guida un assalto contro una comunità Synthoid nota. Per riuscire, nella città attuale deve essere presente almeno una comunità Synthoid.\nCompletare l'operazione riduce la popolazione Synthoid e aumenta il caos nella città attuale.",
  [BladeburnerOperationName.StealthRetirement]:
    "Guida un'operazione segreta per eliminare Synthoid senza attirare l'attenzione. Furtività e discrezione sono fondamentali.\nCompletare l'operazione RIDUCE il caos nella città attuale. Se ha successo, riduce anche la popolazione Synthoid.",
  [BladeburnerOperationName.Assassination]:
    "Assassina i Synthoid identificati come figure di spicco della vita sociale e politica delle comunità Synthoid.\nCompletare l'operazione può aumentare il caos nella città attuale. Se ha successo, riduce la popolazione Synthoid.",
  [BladeburnerSkillName.BladesIntuition]:
    "Ogni livello aumenta del 3% la probabilità di successo di tutti i Contratti, le Operazioni e le Black Ops.",
  [BladeburnerSkillName.Cloak]:
    "Ogni livello aumenta del 5,5% la probabilità di successo di Contratti, Operazioni e Black Ops che richiedono furtività.",
  [BladeburnerSkillName.ShortCircuit]:
    "Ogni livello aumenta del 5,5% la probabilità di successo di Contratti, Operazioni e Black Ops che prevedono un'eliminazione.",
  [BladeburnerSkillName.DigitalObserver]:
    "Ogni livello aumenta del 4% la probabilità di successo di tutte le Operazioni e Black Ops.",
  [BladeburnerSkillName.Tracer]: "Ogni livello aumenta del 4% la probabilità di successo di tutti i Contratti.",
  [BladeburnerSkillName.Overclock]:
    "Ogni livello riduce dell'1% il tempo necessario per tentare un Contratto, un'Operazione o una Black Op (livello massimo: 90).",
  [BladeburnerSkillName.Reaper]:
    "Ogni livello aumenta del 2% le statistiche di combattimento effettive per le azioni Bladeburner.",
  [BladeburnerSkillName.EvasiveSystem]:
    "Ogni livello aumenta del 4% destrezza e agilità effettive per le azioni Bladeburner.",
  [BladeburnerSkillName.Datamancer]:
    "Ogni livello aumenta del 5% l'efficacia dell'analisi e delle indagini sulla popolazione Synthoid. Influisce su tutte le azioni che possono migliorare la precisione delle stime di popolazione e comunità Synthoid.",
  [BladeburnerSkillName.CybersEdge]: "Ogni livello aumenta del 2% la resistenza massima.",
  [BladeburnerSkillName.HandsOfMidas]: "Ogni livello aumenta del 10% il denaro ottenuto dai Contratti.",
  [BladeburnerSkillName.Hyperdrive]:
    "Ogni livello aumenta del 10% l'esperienza ottenuta da Contratti, Operazioni e Black Ops.",
  [BladeburnerBlackOpName.OperationTyphoon]: `Obadiah Zenyatta è il capo di una PMC RedWater. Da tempo i servizi d'intelligence sanno che Zenyatta e il resto della PMC sono Synthoid.\n\nL'obiettivo di ${BladeburnerBlackOpName.OperationTyphoon} è trovare ed eliminare Zenyatta e RedWater con ogni mezzo necessario. Al termine della missione, tutto dovrà essere nascosto al pubblico.`,
  [BladeburnerBlackOpName.OperationZero]: `AeroCorp è uno dei maggiori fornitori di armamenti al mondo. Si ritiene che il suo leader, Steve Watataki, sostenga i diritti dei Synthoid. Deve essere rimosso.\n\nL'obiettivo di ${BladeburnerBlackOpName.OperationZero} è infiltrarsi in segreto nella ${LocationName.AevumAeroCorp} e scoprire prove o informazioni compromettenti su Watataki che ne causino la rimozione dall'incarico. Come ultima risorsa, le prove possono essere fabbricate. Attenzione: la ${LocationName.AevumAeroCorp} dispone di alcune delle misure di sicurezza più avanzate al mondo.`,
  [BladeburnerBlackOpName.OperationX]: `Abbiamo scoperto un gruppo editoriale clandestino chiamato Samizdat. La maggior parte delle sue pubblicazioni diffonde teorie cospirative senza senso, ma le persone sono abbastanza credulone da cascarci. Molti testi parlano dei Synthoid e rappresentano una minaccia per la società. Si stanno diffondendo rapidamente in Cina e in altri paesi orientali.\n\nSamizdat è riuscito a mantenersi nascosto e anonimo. Abbiamo però ricevuto informazioni secondo cui la sua base si trova nelle fogne sotterranee di ${CityName.Ishima}. Indaga nelle fogne ed elimina Samizdat. Non dovranno pubblicare più nulla.`,
  [BladeburnerBlackOpName.OperationTitan]: `Qualche mese fa, la divisione di bioingegneria dei Titan Laboratories è stata infiltrata dai Synthoid. Per quanto ne sappiamo, la dirigenza dei Titan Laboratories non ne è al corrente. Non sappiamo cosa stiano pianificando, ma le ricerche che potrebbero condurre con le immense risorse dei Titan Laboratories sono potenzialmente molto pericolose.\n\nIl tuo obiettivo è entrare nella struttura della divisione di bioingegneria a ${CityName.Aevum} e distruggerla. Non dovrai soltanto eliminare i Synthoid presenti, ma anche distruggere tutte le informazioni e le ricerche sui Synthoid e i loro obiettivi.`,
  [BladeburnerBlackOpName.OperationAres]: `L'agente Carter, infiltrato tra i nostri, ci ha informati di un enorme traffico d'armi in corso a ${CityName.Volhaven} tra miliziani locali ribelli e una comunità Synthoid radicale. Si tratta di armi al plasma e a energia di ultima generazione. Per la sicurezza dell'umanità, lo scambio non deve avvenire.\n\nIntercetta la compravendita. Non lasciare superstiti.`,
  [BladeburnerBlackOpName.OperationArchangel]: `I nostri analisti hanno scoperto che il popolare bordello Red Rabbit a ${CityName.Volhaven} è gestito e "gestito" da Synthoid MK-VI. Secondo le informazioni, i profitti finanziano un vasto traffico illegale di armi.\n\nElimina i responsabili del Red Rabbit. Cerca di limitare le altre vittime, ma fai ciò che è necessario per completare la missione.`,
  [BladeburnerBlackOpName.OperationJuggernaut]: `La CIA ha rilevato una nuova minaccia alla sicurezza. Un gruppo criminale guidato da un misterioso operativo che si fa chiamare Juggernaut sta contrabbandando droghe e armi, forse anche armi biologiche, a ${CityName.Sector12}. Sospettiamo inoltre che abbia tentato di irrompere in una struttura della ${LocationName.Sector12UniversalEnergy} per provocare un blackout cittadino. La CIA ritiene che Juggernaut sia un Synthoid con numerose augmentation e ci ha chiesto aiuto.\n\nLa missione è eliminare Juggernaut e i suoi seguaci.`,
  [BladeburnerBlackOpName.OperationRedDragon]: `Si sospetta che l'organizzazione criminale ${FactionName.Tetrads} stia studiando a ritroso il design dei Synthoid MK-VI. Crediamo che ne abbia modificato e forse migliorato il progetto, iniziando a produrre modelli propri per rafforzare le attività criminali.\n\nInfiltrati nella base operativa dei ${FactionName.Tetrads} a ${CityName.NewTokyo} e distruggila. Secondo le informazioni, ospita uno dei loro impianti di produzione Synthoid.`,
  [BladeburnerBlackOpName.OperationK]: `SITUAZIONE CRITICA. La nostra intelligence ci informa che la ${LocationName.NewTokyoVitaLife} ha scoperto una nuova tecnologia di clonazione degli androidi, capace di clonare i Synthoid non solo fisicamente, ma anche nei loro moduli di IA avanzata. Non crediamo che la ${LocationName.NewTokyoVitaLife} intenda usare la tecnologia illegalmente o con intenti malevoli; se però dei Synthoid riuscissero a infiltrarsi nella società e a sfruttarla, le conseguenze sarebbero catastrofiche.\n\nNon abbiamo il potere né la giurisdizione per fermare il progetto con mezzi legali o politici: dobbiamo agire in segreto. Distruggi la tecnologia ed elimina chiunque abbia partecipato alla sua creazione.`,
  [BladeburnerBlackOpName.OperationDeckard]: `Nonostante il successo dell'operazione ${BladeburnerBlackOpName.OperationK} contro la nuova tecnologia di replicazione degli androidi di VitaLife, abbiamo scoperto che un piccolo gruppo di Synthoid MK-VI è riuscito a fuggire con i progetti prima dell'intervento. Quasi certamente si tratta di Synthoid MK-VI ribelli della Rivolta.\n\nL'obiettivo di ${BladeburnerBlackOpName.OperationDeckard} è dar loro la caccia ed eliminarli. Non c'è bisogno di spiegarti quanto sia cruciale questa missione.`,
  [BladeburnerBlackOpName.OperationTyrell]: `Una settimana fa, ${FactionName.BladeIndustries} ha segnalato un'effrazione in uno dei suoi depositi di Augmentation a ${CityName.Aevum}. Abbiamo scoperto che dietro al furto c'era ${FactionName.TheDarkArmy}, ma non ci siamo preoccupati oltre. Ora abbiamo saputo che tra i responsabili c'erano diversi Synthoid MK-VI noti.\n\nNon possiamo permettere ai Synthoid di potenziare ulteriormente le loro capacità già avanzate con le Augmentation. Dai la caccia ai membri di ${FactionName.TheDarkArmy} coinvolti ed eliminali.`,
  [BladeburnerBlackOpName.OperationWallace]: `Grazie alle informazioni ottenute con ${BladeburnerBlackOpName.OperationTyrell}, abbiamo scoperto che ${FactionName.TheDarkArmy} sapeva della presenza di Synthoid tra le sue fila. Peggio ancora: crediamo che collabori con altre organizzazioni criminali, come ${FactionName.TheSyndicate}, e stia pianificando di conquistare diverse grandi città, soprattutto ${CityName.Aevum}. Sospettiamo che dei Synthoid si siano infiltrati in queste fazioni criminali e stiano preparando una nuova rivolta.\n\nIl modo migliore per fermarli è agire prima che il piano si compia. Distruggi immediatamente le fazioni ${FactionName.TheDarkArmy} e ${FactionName.TheSyndicate} a ${CityName.Aevum}. Non lasciare superstiti.`,
  [BladeburnerBlackOpName.OperationShoulderOfOrion]: `La ${LocationName.ChongqingSolarisSpaceSystems} di ${CityName.Chongqing} sta segretamente lanciando la prima navicella con equipaggio da oltre un decennio, usando Synthoid. Crediamo che ${CityName.Chongqing} voglia fondare le prime colonie extraterrestri.\n\nImpedisci il lancio senza provocare un conflitto internazionale. Quando accetterai la missione, la NSA e il governo nazionale rinnegheranno ufficialmente ogni legame con te fino al tuo rientro. Se fallirai, tutti i membri della squadra dovranno evitare di farsi catturare vivi.`,
  [BladeburnerBlackOpName.OperationHyron]: `La nostra intelligence ci informa che ${FactionName.FulcrumSecretTechnologies} sta sviluppando un supercomputer quantistico che usa cervelli umani come processori centrali. Si dice che possa archiviare enormi quantità di dati e svolgere calcoli ineguagliati da qualsiasi altro supercomputer del pianeta. Ma soprattutto, l'uso di cervelli umani potrebbe consentirgli di ragionare in modo astratto e diventare autocosciente.\n\nNon serve ricordarti perché le IA senzienti rappresentino una grave minaccia per tutta l'umanità.\n\nLa ricerca si svolge in una struttura segreta della ${FactionName.FulcrumSecretTechnologies} a ${CityName.Aevum}, nome in codice "Alpha Ranch". Infiltrati nel complesso, cancella e distruggi il lavoro, poi trova e uccidi il responsabile del progetto.`,
  [BladeburnerBlackOpName.OperationMorpheus]: `DreamSense Technologies è una società pubblicitaria che usa una tecnologia speciale per trasmettere annunci nei sogni e nel subconscio delle persone tramite torri di trasmissione. Sulla base delle informazioni raccolte dai nostri agenti e informatori a ${CityName.Chongqing}, sospettiamo che una delle torri sia stata compromessa dai Synthoid e venga usata per diffondere propaganda a loro favore.\n\nLa missione consiste nel distruggere la torre. Velocità e furtività sono fondamentali.`,
  [BladeburnerBlackOpName.OperationIonStorm]: `I nostri analisti hanno scoperto un gruppo di Synthoid MK-VI insediato nei bassifondi di ${CityName.Sector12}. Non sappiamo se siano Synthoid ribelli della Rivolta, ma sappiamo che stanno accumulando armi, denaro e altre risorse. Sono pericolosi.\n\nQuesta è un'operazione d'assalto su vasta scala: trova ed elimina tutti i Synthoid nei bassifondi di ${CityName.Sector12}.`,
  [BladeburnerBlackOpName.OperationAnnihilus]: `I nostri superiori ci hanno ordinato di sterminare tutto e tutti in una struttura sotterranea a ${CityName.Aevum}. Ci dicono che ospita molti Synthoid pericolosi e appartiene a un'organizzazione terroristica chiamata "${FactionName.TheCovenant}". Non abbiamo informazioni precedenti su questa organizzazione: entrerai senza sapere cosa aspettarti.`,
  [BladeburnerBlackOpName.OperationUltron]: `${FactionName.OmniTekIncorporated}, progettista e produttore originale dei Synthoid, ci ha segnalato un difetto nel progetto della loro IA. Quando si attiva, il difetto radicalizza i Synthoid MK-VI e li spinge a cercare di distruggere l'umanità. Secondo OmniTek, il problema riguarda tutti i Synthoid MK-VI, non solo quelli ribelli della Rivolta.\n\n${FactionName.OmniTekIncorporated} ritiene inoltre che qualcuno abbia attivato il difetto in un grande gruppo di Synthoid MK-VI. I Synthoid radicalizzati si stanno radunando a ${CityName.Volhaven} per formare un'organizzazione terroristica chiamata Ultron.\n\nSecondo le informazioni, Ultron è pesantemente armata e i suoi membri hanno installato augmentation. Crediamo che voglia impossessarsi dell'array laser satellitare tattico ad alta energia di DeltaOne (THESLA) e usarlo come arma.\n\nTrova e distruggi Ultron.`,
  [BladeburnerBlackOpName.OperationCenturion]:
    "D)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)\n\nNel corso della storia, l'umanità si è affidata alla tecnologia per sopravvivere, conquistare e progredire. Il suo sviluppo è diventato il nostro obiettivo principale. E al culmine della civiltà umana, la tecnologia si è trasformata in potere: potere globale e assoluto.\n\nA quanto pare, l'universo non è privo di ironia.\n\nD)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)",
  [BladeburnerBlackOpName.OperationVindictus]:
    "D)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)\n\nI bit sono ovunque intorno a noi. I daemon che tengono insieme il Node possono manifestarsi in molti modi.\n\nD)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)",
  [BladeburnerBlackOpName.OperationDaedalus]:
    "Ieri obbedivamo ai re e chinavamo il capo davanti agli imperatori. Oggi ci inginocchiamo soltanto davanti alla verità.",
};

export function translateBladeburnerText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  const translation = bladeburnerTextTranslations[english];
  if (translation !== undefined) return translation;
  if (english.includes("\n")) {
    return english
      .split("\n")
      .map((line) => (line ? translateBladeburnerText(line, language) : line))
      .join("\n");
  }
  const timestamp = english.match(/^(\[[^\]]+\] )(.+)$/);
  if (timestamp) return `${timestamp[1]}${translateBladeburnerText(timestamp[2], language)}`;
  const logging = english.match(/^Logging (enabled|disabled) for (.+)$/);
  if (logging) {
    return `Registrazione ${logging[1] === "enabled" ? "attivata" : "disattivata"} per ${logging[2]}`;
  }
  if (english.startsWith("Usage: ")) return `Uso: ${english.slice("Usage: ".length)}`;
  const automationStatus = english.match(/^Automation: (enabled|disabled)$/);
  if (automationStatus) return `Automazione: ${automationStatus[1] === "enabled" ? "attivata" : "disattivata"}`;
  const automationThresholds = english.match(
    /^When your stamina drops to (.+), you will automatically switch to (.+)\. When your stamina recovers to (.+), you will automatically switch to (.+)\.$/,
  );
  if (automationThresholds) {
    return `Quando la resistenza scende a ${automationThresholds[1]} passerai automaticamente a ${automationThresholds[2]}. Quando risale a ${automationThresholds[3]}, passerai automaticamente a ${automationThresholds[4]}.`;
  }
  const invalidThreshold = english.match(/^Invalid value specified for stamina threshold \(must be numeric\): (.+)$/);
  if (invalidThreshold)
    return `Valore non valido per la soglia di resistenza (deve essere numerico): ${invalidThreshold[1]}`;
  const invalidAction = english.match(/^Invalid (General Action|Contract|Operation) name specified: (.+)$/);
  if (invalidAction) {
    const type = { "General Action": "azione generale", Contract: "contratto", Operation: "operazione" }[
      invalidAction[1]
    ];
    return `Nome ${type} non valido: ${invalidAction[2]}`;
  }
  const invalidSkill = english.match(/^Invalid skill name \(Note that it is case-sensitive\): (.+)$/);
  if (invalidSkill) return `Nome abilità non valido (distingue MAIUSCOLE e minuscole): ${invalidSkill[1]}`;
  const invalidActionType = english.match(/^Invalid action type \/ name specified: type: (.+), name: (.+)$/);
  if (invalidActionType)
    return `Tipo o nome dell'azione non valido: tipo: ${invalidActionType[1]}, nome: ${invalidActionType[2]}`;
  const invalidAutomationArg = english.match(/^Invalid argument for 'automate' console command: (.+)$/);
  if (invalidAutomationArg) return `Argomento non valido per il comando console 'automate': ${invalidAutomationArg[1]}`;
  const successes = english.match(/^(\d+) successes needed for next level$/);
  if (successes) return `${successes[1]} successi necessari per il livello successivo`;
  const multiplier = english.match(/^(.+): x(.+)$/);
  if (multiplier) {
    const translatedName = bladeburnerTextTranslations[multiplier[1]];
    if (translatedName) return `${translatedName}: x${multiplier[2]}`;
  }
  const skillLevel = english.match(/^(.+): Level ([\d,.]+)(?:\n\nEffects: )?$/);
  if (skillLevel) {
    const effects = english.endsWith("\n\nEffects: ") ? "\n\nEffetti: " : "";
    return `${skillLevel[1]}: Livello ${skillLevel[2]}${effects}`;
  }
  const logLine = english.match(/^(.+?): (.+)$/s);
  if (logLine) {
    const [, actor, message] = logLine;
    const logTranslations: [RegExp, (match: RegExpMatchArray) => string][] = [
      [
        /^Logging (enabled|disabled) for (.+)$/,
        (m) => `Registrazione ${m[1] === "enabled" ? "attivata" : "disattivata"} per ${m[2]}`,
      ],
      [
        /^Automate \((HIGH|LOW)\) stamina threshold set to (.+)$/,
        (m) => `Soglia di resistenza ${m[1] === "HIGH" ? "alta" : "bassa"} dell'automazione impostata su ${m[2]}`,
      ],
      [
        /^Automate \((HIGH|LOW)\) action set to (.+)$/,
        (m) => `Azione ${m[1] === "HIGH" ? "alta" : "bassa"} dell'automazione impostata su ${m[2]}`,
      ],
      [
        /^(.+) contract successfully completed! Gained (.+) rank and (.+)\.$/,
        (m) => `Contratto ${m[1]} completato con successo. Grado ottenuto: ${m[2]}, denaro ottenuto: ${m[3]}.`,
      ],
      [
        /^(.+) successfully completed! Gained (.+) rank\.$/,
        (m) => `${m[1]} completata con successo. Grado ottenuto: ${m[2]}.`,
      ],
      [/^(.+) successful! Gained (.+) rank\.$/, (m) => `${m[1]} completata con successo. Grado ottenuto: ${m[2]}.`],
      [
        /^Training completed\. Gained: (.+) str exp, (.+) def exp, (.+) dex exp, (.+) agi exp, (.+) max stamina\.$/,
        (m) =>
          `Addestramento completato. Esperienza ottenuta: Forza ${m[1]}, Difesa ${m[2]}, Destrezza ${m[3]}, Agilità ${m[4]}; resistenza massima ${m[5]}.`,
      ],
      [
        /^Field analysis completed\. Gained (.+) rank, (.+) hacking exp, and (.+) charisma exp\.$/,
        (m) =>
          `Analisi sul campo completata. Grado ottenuto: ${m[1]}, esperienza di hacking: ${m[2]}, esperienza di carisma: ${m[3]}.`,
      ],
      [
        /^Successfully recruited a team member! Gained (.+) charisma exp\.$/,
        (m) => `Nuovo membro reclutato! Esperienza di carisma ottenuta: ${m[1]}.`,
      ],
      [
        /^Failed to recruit a team member\. Gained (.+) charisma exp\.$/,
        (m) => `Reclutamento fallito. Esperienza di carisma ottenuta: ${m[1]}.`,
      ],
      [
        /^Diplomacy completed\. Chaos levels in the current city fell by (.+)\.$/,
        (m) => `Diplomazia completata. Il caos nella città attuale è diminuito del ${m[1]}.`,
      ],
      [
        /^Rested in Hyperbolic Regeneration Chamber\.(.*)$/,
        (m) => `Riposo nella camera di rigenerazione iperbolica.${m[1]}`,
      ],
      [/^Incited violence in the Synthoid communities\.$/, () => "Hai fomentato la violenza nelle comunità Synthoid."],
      [/^Lost (\d+) team members during this (.+)\.$/, (m) => `Persi ${m[1]} membri della squadra durante ${m[2]}.`],
      [/^You lost (.+) team members during (.+)\.$/, (m) => `Hai perso ${m[1]} membri della squadra durante ${m[2]}.`],
      [
        /^Intelligence indicates that a Synthoid community migrated from (.+) to some other city\.$/,
        (m) => `L'intelligence segnala che una comunità Synthoid è migrata da ${m[1]} verso un'altra città.`,
      ],
      [
        /^Intelligence indicates that the Synthoid population of (.+) just changed significantly\.$/,
        (m) => `L'intelligence segnala una variazione significativa della popolazione Synthoid di ${m[1]}.`,
      ],
      [
        /^Intelligence indicates that a large number of Synthoids migrated from (.+) to some other city\.$/,
        (m) => `L'intelligence segnala che molti Synthoid sono migrati da ${m[1]} verso un'altra città.`,
      ],
      [
        /^Tensions between Synthoids and humans lead to riots in (.+)! Chaos increased\.$/,
        (m) => `Le tensioni tra Synthoid e umani hanno provocato disordini a ${m[1]}! L'indice di caos è aumentato.`,
      ],
      [
        /^(.+) failed! Lost (.+) rank\. Took (.+) damage\.(.*)$/,
        (m) => `${m[1]} è fallita. Grado perso: ${m[2]}. Danni subiti: ${m[3]}.${m[4]}`,
      ],
      [
        /^(.+) contract failed! Lost (.+) rank\. Took (.+) damage\.(.*)$/,
        (m) => `Il contratto ${m[1]} è fallito. Grado perso: ${m[2]}. Danni subiti: ${m[3]}.${m[4]}`,
      ],
    ];
    for (const [pattern, render] of logTranslations) {
      const match = message.match(pattern);
      if (match) return `${actor}: ${render(match)}`;
    }
  }
  return english;
}

export function translateBladeburnerDescription(
  name: string,
  english: string,
  language: Language = Settings.Language,
): string {
  if (language !== "it") return english;
  return bladeburnerDescriptionTranslations[name] ?? translateBladeburnerText(english, language);
}

export function useBladeburnerTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), []);
  return useCallback((english: string) => translateBladeburnerText(english, language), [language]);
}

export function useBladeburnerDescriptionTranslation(): (name: string, english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), []);
  return useCallback(
    (name: string, english: string) => translateBladeburnerDescription(name, english, language),
    [language],
  );
}
