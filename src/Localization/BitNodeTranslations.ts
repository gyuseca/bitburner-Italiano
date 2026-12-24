import React from "react";
import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const bitNodeTextTranslations: Record<string, string> = {
  "The original BitNode": "Il BitNode originale",
  "From the shadows, they rose": "Dalle ombre, sono emersi",
  "The Price of Civilization": "Il prezzo della civiltà",
  "The Man and the Machine": "L'uomo e la macchina",
  Posthuman: "Postumano",
  "Like Tears in Rain": "Come lacrime nella pioggia",
  "More human than humans": "Più umani degli umani",
  "Money never sleeps": "Il denaro non dorme mai",
  "Hacknet Unleashed": "Hacknet scatenato",
  "Your body is not who you are": "Il tuo corpo non è ciò che sei",
  "Okay. Sell it all.": "Va bene. Vendi tutto.",
  "Repeat.": "Ripeti.",
  "1 step back, 2 steps forward": "Un passo indietro, due passi avanti",
  "Territory exists only in the 'net": "Il territorio esiste solo nella rete",
  "The rules have changed": "Le regole sono cambiate",
  "This is the first BitNode created by the Enders to imprison the minds of humans. It became the prototype and testing ground for all of the BitNodes that followed.":
    "Questo è il primo BitNode creato dagli Enders per imprigionare le menti umane. È diventato il prototipo e il banco di prova per tutti i BitNode successivi.",
  "This is the first BitNode that you play through. It has no special modifications or mechanics.":
    "Questo è il primo BitNode che affronterai. Non presenta modifiche o meccaniche speciali.",
  "This Source-File lets the player start with 32GB of RAM on their home computer when entering a new BitNode and increases all of the player's multipliers by:":
    "Questo Source-File permette di iniziare un nuovo BitNode con 32GB di RAM sul computer di casa e aumenta tutti i moltiplicatori del giocatore di:",
  "Certain factions (": "Alcune fazioni (",
  ") give the player the ability to form and manage their own gang, which can earn the player money and reputation with the corresponding faction. The gang faction offers more augmentations than other factions, and in BitNode-2, it offers The Red Pill.":
    ") permettono di fondare e gestire una gang, che può fruttare denaro e reputazione presso la fazione corrispondente. La fazione della gang offre più Augmentation delle altre e, nel BitNode-2, anche The Red Pill.",
  "Organized crime groups quickly filled the void of power left behind from the collapse of Western government in the 2050s. As society and civilization broke down, people quickly succumbed to the innate human impulse of evil and savagery. The organized crime factions quickly rose to the top of the modern world.":
    "Negli anni 2050, i gruppi criminali organizzati occuparono rapidamente il vuoto di potere lasciato dal collasso dei governi occidentali. Con il disgregarsi della società e della civiltà, le persone cedettero presto agli impulsi umani più violenti. Le fazioni criminali organizzate conquistarono rapidamente i vertici del mondo moderno.",
  "This Source-File allows you to form gangs in other BitNodes once your karma decreases to a certain value. It also increases your crime success rate, crime money, and charisma multipliers by:":
    "Questo Source-File permette di fondare gang negli altri BitNode quando il Karma scende sotto una certa soglia. Aumenta inoltre i moltiplicatori di successo dei crimini, guadagni dai crimini e carisma di:",
  "Our greatest illusion is that a healthy society can revolve around a single-minded pursuit of wealth.":
    "La nostra più grande illusione è credere che una società sana possa fondarsi sulla ricerca ossessiva della ricchezza.",
  "Sometime in the early 21st century, economic and political globalization turned the world into a corporatocracy, and it never looked back. Now, the privileged elite will happily bankrupt their own countrymen, decimate their own community, and evict their neighbors from houses in their desperate bid to increase their wealth.":
    "All'inizio del XXI secolo, la globalizzazione economica e politica trasformò il mondo in una corporatocrazia, senza possibilità di ritorno. Ora l'élite privilegiata manda in bancarotta i propri concittadini, distrugge le comunità e sfratta i vicini pur di accrescere la propria ricchezza.",
  "In this BitNode, you can create and manage your own corporation. Running a successful corporation has the potential to generate massive profits.":
    "In questo BitNode puoi creare e gestire una tua Corporation. Se avrà successo, potrà generare enormi profitti.",
  "This Source-File lets you create corporations on other BitNodes (although some BitNodes will disable this mechanic) and level 3 permanently unlocks the full API. This Source-File also increases your charisma and company salary multipliers by:":
    "Questo Source-File permette di creare Corporation negli altri BitNode (anche se alcuni disattivano questa meccanica); al livello 3 sblocca permanentemente l'API completa. Aumenta inoltre i moltiplicatori di carisma e stipendio aziendale di:",
  "The Singularity has arrived. The human race is gone, replaced by artificially super intelligent beings that are more machine than man.":
    "La Singolarità è arrivata. La razza umana è scomparsa, sostituita da esseri artificialmente superintelligenti, più macchina che uomo.",
  "In this BitNode, you will gain access to a new set of Netscript functions known as Singularity functions. These functions allow you to control most aspects of the game through scripts, including working for factions/companies, purchasing/installing augmentations, and creating programs.":
    "In questo BitNode avrai accesso alle funzioni Netscript chiamate Singularity. Ti permettono di controllare tramite script gran parte del gioco, per esempio lavorare per fazioni o aziende, acquistare e installare Augmentation e creare programmi.",
  "This Source-File lets you access and use the Singularity functions outside of this BitNode. Each level of this Source-File reduces the RAM cost of singularity functions in other BitNodes:":
    "Questo Source-File permette di accedere e usare le funzioni Singularity anche negli altri BitNode. Ogni livello riduce il costo in RAM delle funzioni Singularity negli altri BitNode:",
  "They said it couldn't be done. They said the human brain, along with its consciousness and intelligence, couldn't be replicated. They said the complexity of the brain results from unpredictable, nonlinear interactions that couldn't be modeled by 1's and 0's. They were wrong.":
    "Dicevano che fosse impossibile. Dicevano che il cervello umano, con la sua coscienza e intelligenza, non potesse essere replicato. Sostenevano che la sua complessità derivasse da interazioni imprevedibili e non lineari, impossibili da modellare con 1 e 0. Si sbagliavano.",
  "This Source-File grants you a new stat called Intelligence. Intelligence is unique because it is permanent and persistent (it never gets reset back to 1). However, gaining Intelligence experience is much slower than other stats. Higher Intelligence levels will boost your production for many actions in the game.":
    "Questo Source-File aggiunge una nuova statistica: Intelligenza. È permanente e persistente (non torna mai a 1), ma l'esperienza si accumula molto più lentamente rispetto alle altre statistiche. Un livello di Intelligenza più alto aumenta la produttività di molte attività.",
  "In addition, this Source-File will unlock:": "Inoltre, questo Source-File sblocca:",
  " Netscript function": " funzione Netscript",
  "Permanent access to ": "Accesso permanente a ",
  "Access to BitNode multiplier information on the ":
    "Accesso alle informazioni sui moltiplicatori del BitNode nella pagina ",
  " page": " pagina",
  "It will also raise all of your hacking-related multipliers by:":
    "Aumenta inoltre tutti i moltiplicatori legati all'hacking di:",
  "In the middle of the 21st century, ": "A metà del XXI secolo, ",
  " began designing and manufacturing advanced synthetic androids, or Synthoids for short. They achieved a major technological breakthrough in the sixth generation of their Synthoid design, called MK-VI, by developing a hyper-intelligent AI. Many argue that this was the first sentient AI ever created. This resulted in Synthoid models that were stronger, faster, and more intelligent than the humans that had created them.":
    " iniziò a progettare e produrre androidi sintetici avanzati, detti Synthoid. Con la sesta generazione, MK-VI, raggiunse una svolta tecnologica creando un'IA iperintelligente. Secondo molti, fu la prima IA senziente mai realizzata. I Synthoid risultanti erano più forti, veloci e intelligenti degli esseri umani che li avevano creati.",
  "In this BitNode, you will be able to access the Bladeburner division at the NSA, which provides a new mechanic for progression.":
    "In questo BitNode potrai accedere alla divisione Bladeburner della NSA, che introduce una nuova meccanica di progressione.",
  "This Source-File allows you to access the NSA's Bladeburner division in other BitNodes. In addition, this Source-File will raise both the level and experience gain rate of all your combat stats by:":
    "Questo Source-File permette di accedere alla divisione Bladeburner della NSA negli altri BitNode. Aumenta inoltre il livello e il guadagno di esperienza di tutte le statistiche di combattimento di:",
  "In the middle of the 21st century, you were doing cutting-edge work at ":
    "A metà del XXI secolo, lavoravi a progetti all'avanguardia presso ",
  " as part of the AI design team for advanced synthetic androids, or Synthoids for short. You helped achieve a major technological breakthrough in the sixth generation of the company's Synthoid design, called MK-VI, by developing a hyper-intelligent AI. Many argue that this was the first sentient AI ever created. This resulted in Synthoid models that were stronger, faster, and more intelligent than the humans that had created them.":
    " come parte del gruppo di progettazione dell'IA per androidi sintetici avanzati, detti Synthoid. Contribuisti alla svolta tecnologica della sesta generazione, MK-VI, creando un'IA iperintelligente. Secondo molti, fu la prima IA senziente mai realizzata. I Synthoid risultanti erano più forti, veloci e intelligenti degli esseri umani che li avevano creati.",
  "This Source-File allows you to access the NSA's Bladeburner division in other BitNodes. In addition, this Source-File will increase all of your Bladeburner multipliers by:":
    "Questo Source-File permette di accedere alla divisione Bladeburner della NSA negli altri BitNode. Aumenta inoltre tutti i moltiplicatori Bladeburner di:",
  ' and immediately receive "': " e riceverai subito l'Augmentation \"",
  '" augmentation after joining the Bladeburner division': '" dopo esserti unito alla divisione Bladeburner',
  "You are trying to make a name for yourself as an up-and-coming hedge fund manager on Wall Street.":
    "Vuoi farti un nome a Wall Street come gestore emergente di un hedge fund.",
  "In this BitNode:": "In questo BitNode:",
  "Your starting money is 250 million.": "Inizi con 250 milioni.",
  "You start with a WSE membership and access to the TIX API.": "Hai già un'iscrizione al WSE e accesso alla TIX API.",
  "You can short stocks and place different types of orders (limit/stop).":
    "Puoi vendere allo scoperto e inserire diversi tipi di ordine (limit/stop).",
  "This Source-File grants the following benefits:": "Questo Source-File offre i seguenti vantaggi:",
  "Level 1: Permanent access to WSE and TIX API": "Livello 1: accesso permanente al WSE e alla TIX API",
  "Level 2: Ability to short stocks in other BitNodes":
    "Livello 2: possibilità di vendere allo scoperto negli altri BitNode",
  "Level 3: Ability to use limit/stop orders in other BitNodes":
    "Livello 3: possibilità di usare ordini limit/stop negli altri BitNode",
  "This Source-File also increases your grow() power multiplier by:":
    "Questo Source-File aumenta inoltre il moltiplicatore di potenza di grow() di:",
  "When ": "Quando ",
  " released their open-source Linux distro Chapeau, it quickly became the OS of choice for the underground hacking community. Chapeau became especially notorious for powering the Hacknet, which is a global, decentralized network used for nefarious purposes.":
    " pubblicò la distribuzione Linux open source Chapeau, questa divenne presto il sistema operativo preferito dalla comunità hacker clandestina. Chapeau divenne famosa soprattutto per alimentare Hacknet, una rete globale decentralizzata usata per scopi illeciti.",
  " quickly abandoned the project and dissociated themselves from it.":
    " abbandonò presto il progetto e prese le distanze.",
  "This BitNode unlocks the Hacknet Server, which is an upgraded version of the Hacknet Node. Hacknet Servers generate hashes, which can be spent on a variety of different upgrades.":
    "Questo BitNode sblocca i server Hacknet, una versione migliorata degli Hacknet Node. Generano hash che puoi spendere per acquistare diversi potenziamenti.",
  "Level 1: Permanently unlocks the Hacknet Server in other BitNodes":
    "Livello 1: sblocca permanentemente i server Hacknet negli altri BitNode",
  "Level 2: You start with 128GB of RAM on your home computer when entering a new BitNode":
    "Livello 2: inizi ogni nuovo BitNode con 128GB di RAM sul computer di casa",
  "Level 3: Grants a highly-upgraded Hacknet Server when entering a new BitNode":
    "Livello 3: all'ingresso in un nuovo BitNode ricevi un server Hacknet notevolmente potenziato",
  "(Note that the Level 3 effect of this Source-File only applies when entering a new BitNode, NOT when installing augmentations.)":
    "(L'effetto di livello 3 di questo Source-File si applica solo quando entri in un nuovo BitNode, NON quando installi le Augmentation.)",
  "This Source-File also increases Hacknet production and reduces Hacknet costs by:":
    "Questo Source-File aumenta inoltre la produzione Hacknet e riduce i relativi costi di:",
  "In 2084, VitaLife unveiled to the world the Persona Core, a technology that allowed people to digitize their consciousness. Their consciousness could then be transferred into Synthoids or other bodies by transmitting the digitized data. Human bodies became nothing more than 'sleeves' for the human consciousness. Mankind had finally achieved immortality - at least for those that could afford it.":
    "Nel 2084 VitaLife presentò il Persona Core, una tecnologia che permetteva di digitalizzare la coscienza e trasferirla in Synthoid o altri corpi. Il corpo umano divenne una semplice \"sleeve\" per la coscienza. L'umanità aveva finalmente raggiunto l'immortalità, almeno per chi poteva permettersela.",
  "This BitNode unlocks Sleeve and Grafting technology:": "Questo BitNode sblocca le tecnologie Sleeve e Grafting:",
  "Sleeve: Duplicate your consciousness into Synthoids, allowing you to perform different tasks asynchronously. You cannot buy Sleeves or upgrade them outside this BitNode.":
    "Sleeve: duplica la tua coscienza nei Synthoid per svolgere attività diverse in parallelo. Non puoi acquistare o potenziare Sleeve al di fuori di questo BitNode.",
  "Grafting: Visit VitaLife in New Tokyo to get access to this technology. It allows you to graft augmentations, which is an alternative way of installing augmentations.":
    "Grafting: visita VitaLife a New Tokyo per accedere a questa tecnologia e innestare Augmentation, un metodo alternativo per installarle.",
  "This Source-File unlocks Sleeve and Grafting API in other BitNodes. Each level of this Source-File also grants you a Sleeve.":
    "Questo Source-File sblocca le API Sleeve e Grafting negli altri BitNode. Ogni livello ti assegna anche una Sleeve.",
  "The 2050s was defined by the massive amounts of violent civil unrest and anarchic rebellion that rose all around the world. It was this period of disorder that eventually led to the governmental reformation of many global superpowers, most notably the USA and China. But just as the world was slowly beginning to recover from these dark times, financial catastrophes hit.":
    "Gli anni 2050 furono segnati da violente rivolte civili e ribellioni anarchiche in tutto il mondo. Quel periodo di disordine portò alla riforma dei governi di molte superpotenze, in particolare Stati Uniti e Cina. Proprio mentre il mondo iniziava a riprendersi, arrivarono catastrofi finanziarie.",
  "In many countries, the high cost of trying to deal with the civil disorder bankrupted the governments. In all of this chaos and confusion, hackers were able to steal billions of dollars from the world's largest electronic banks, prompting an international banking crisis as governments were unable to bail out insolvent banks. Now, the world is slowly crumbling in the middle of the biggest economic crisis of all time.":
    "In molti paesi, il costo per contenere i disordini civili mandò in bancarotta i governi. Nel caos, gli hacker sottrassero miliardi alle più grandi banche elettroniche del mondo, innescando una crisi bancaria internazionale: i governi non riuscivano a salvare gli istituti insolventi. Ora il mondo crolla lentamente nella più grande crisi economica di sempre.",
  "This Source-File makes it so that company favor increases BOTH the player's salary and reputation gain rate at that company by 1% per favor (rather than just the reputation gain). This Source-File also increases the player's company salary and reputation gain multipliers by:":
    "Questo Source-File fa sì che ogni punto di favore aziendale aumenti dell'1% SIA lo stipendio SIA il guadagno di reputazione presso quell'azienda (e non solo la reputazione). Aumenta inoltre i moltiplicatori di stipendio e reputazione aziendale di:",
  "It also reduces the price increase for every augmentation bought by:":
    "Riduce inoltre l'aumento di prezzo per ogni Augmentation acquistata di:",
  "To iterate is human; to recurse, divine.": "Iterare è umano; ricorrere, divino.",
  "Every time this BitNode is destroyed, it becomes slightly harder. Destroying this BitNode will give you Source-File 12, or if you already have this Source-File, it will upgrade its level. There is no maximum level for Source-File 12.":
    "Ogni volta che completi questo BitNode, diventa leggermente più difficile. Otterrai il Source-File 12 oppure, se lo possiedi già, ne aumenterai il livello. Il Source-File 12 non ha un livello massimo.",
  "This Source-File lets you start any BitNodes with Neuroflux Governor equal to the level of this Source-File.":
    "Questo Source-File ti permette di iniziare ogni BitNode con Neuroflux Governor al livello del Source-File.",
  "With the invention of augmentations in the 2040s, a religious group known as the":
    "Con l'invenzione delle Augmentation negli anni 2040, un gruppo religioso noto come",
  " has rallied far more support than anyone would have hoped.":
    " ha raccolto molto più sostegno di quanto si potesse sperare.",
  'Their leader, Allison "Mother" Stanek is said to have created her own augmentation whose power goes beyond any other. Find her in ':
    'Si dice che la leader, Allison "Mother" Stanek, abbia creato un\'Augmentation più potente di ogni altra. Trovala a ',
  " and gain her trust.": " e conquista la sua fiducia.",
  "This Source-File lets the ": "Questo Source-File permette alla ",
  " appear in other BitNodes.": " di apparire negli altri BitNode.",
  "Each level of this Source-File increases the size of Stanek's Gift.":
    "Ogni livello di questo Source-File aumenta le dimensioni del Dono di Stanek.",
  "Due to the effect of Source-File 7.3, you must accept Stanek's Gift before joining the Bladeburner division if you have that Source-File.":
    "Per effetto del Source-File 7.3, se lo possiedi devi accettare il Dono di Stanek prima di unirti alla divisione Bladeburner.",
  "In late 2070, the .org bubble burst, and most of the newly-implemented IPvGO 'net collapsed overnight. Since then, various factions have been fighting over small subnets to control their computational power. These subnets are very valuable in the right hands, if you can wrest them from their current owners. You will be opposed by the other factions, but you can overcome them with careful choices. Prevent their attempts to destroy your networks by controlling the open space in the 'net!":
    "Alla fine del 2070 scoppiò la bolla .org e gran parte della neonata rete IPvGO collassò in una notte. Da allora, diverse fazioni si contendono piccole subnet per controllarne la potenza di calcolo. Se riuscirai a sottrarle agli attuali proprietari, saranno molto preziose. Le altre fazioni ti ostacoleranno, ma potrai batterle con scelte attente. Impedisci loro di distruggere le tue reti controllando gli spazi liberi della rete!",
  "Level 1: 100% increased stat multipliers from Node Power":
    "Livello 1: +100% ai moltiplicatori delle statistiche derivanti dalla potenza dei nodi",
  "Level 2: Permanently unlocks the go.cheat API": "Livello 2: sblocca permanentemente l'API go.cheat",
  "Level 3: 25% additive increased success rate for the go.cheat API":
    "Livello 3: +25% additivo alla probabilità di successo dell'API go.cheat",
  "This Source-File also increases the maximum favor from winstreaks you can gain for each faction to:":
    "Questo Source-File aumenta inoltre il favore massimo ottenibile con le serie di vittorie presso ogni fazione a:",
  "and increases the reputation converted to favor for winning two games in a row to:":
    "e aumenta la reputazione convertita in favore vincendo due partite di fila a:",
  "Level 1: 200k rep equivalent": "Livello 1: equivalente a 200k di reputazione",
  "Level 2: 300k rep equivalent": "Livello 2: equivalente a 300k di reputazione",
  "Level 3: 400k rep equivalent": "Livello 3: equivalente a 400k di reputazione",
  "Level 1: 1000 rep to favor": "Livello 1: 1000 reputazione convertita in favore",
  "Level 2: 1500 rep to favor": "Livello 2: 1500 reputazione convertita in favore",
  "Level 3: 2000 rep to favor": "Livello 3: 2000 reputazione convertita in favore",
  "Delving into the uncharted and secretive parts of the internet comes with the promise of freedom from oppressive authority and surveillance. Leaving stability behind and turning to the dark web comes with risks... but also rewards.":
    "Esplorare le zone inesplorate e segrete di Internet promette libertà dall'autorità oppressiva e dalla sorveglianza. Abbandonare la stabilità per il dark web comporta rischi... ma anche ricompense.",
  'Unlike the traditional network of servers, the "dark" net is a constantly shifting, complex, unreliable place where servers can move or disappear at any moment. Long-distance communication is often impossible, requiring scripts to be self-sufficient and durable, and spread themselves to stay alive. If you can take advantage of the darknet servers\' weak passwords and leaky logs, you will be able to gain access to the deepest parts of the darknet and its secrets.':
    "A differenza della rete tradizionale, il darknet è un ambiente mutevole, complesso e inaffidabile, dove i server possono spostarsi o sparire in qualsiasi momento. Le comunicazioni a lunga distanza sono spesso impossibili: gli script devono essere autonomi, resistenti e capaci di diffondersi per sopravvivere. Sfruttando le password deboli e i log compromessi dei server darknet, potrai raggiungerne le parti più profonde e scoprirne i segreti.",
  "In this BitNode, the Daedalus faction has not yet found and monopolized the fabled Red Pill augmentation. Legends say it can be found somewhere, out there in the dark...":
    "In questo BitNode, la fazione Daedalus non ha ancora trovato e monopolizzato la leggendaria Augmentation The Red Pill. Le leggende dicono che si trovi da qualche parte, nell'oscurità...",
  "Level 1: Permanently start with the TOR router and ": "Livello 1: inizi permanentemente con il router TOR e ",
  ", and unlock the full dark web on all BitNodes.": ", e sblocca l'intero dark web in tutti i BitNode.",
  "Level 2: Your charisma level increases job salary and rep gain. Also increases authentication speed by 20%":
    "Livello 2: il livello di carisma aumenta lo stipendio e la reputazione ottenuti lavorando. Aumenta anche del 20% la velocità di autenticazione.",
  "Level 3: Your charisma level increases faction work rep gain. Also increases the xp and money gained from .cache files by 50%.":
    "Livello 3: il livello di carisma aumenta la reputazione ottenuta lavorando per le fazioni. Aumenta inoltre del 50% esperienza e denaro ottenuti dai file .cache.",
  "This Source-File can only be acquired with obscure knowledge of the game, Javascript, and the web ecosystem.":
    "Questo Source-File si può ottenere solo conoscendo a fondo il gioco, JavaScript e l'ecosistema web.",
  "It increases all of the player's multipliers by 0.1%": "Aumenta tutti i moltiplicatori del giocatore dello 0,1%.",
  "You have found the following exploits:": "Hai trovato i seguenti exploit:",
  "WARNING: USING THIS PROGRAM WILL CAUSE YOU TO LOSE ALL OF YOUR PROGRESS ON THE CURRENT BITNODE.":
    "ATTENZIONE: L'USO DI QUESTO PROGRAMMA COMPORTERÀ LA PERDITA DI TUTTI I PROGRESSI NEL BITNODE CORRENTE.",
  "Do you want to travel to the BitNode Nexus? This allows you to reset the current BitNode and select a new one.":
    "Vuoi raggiungere il BitNode Nexus? Potrai azzerare il BitNode corrente e sceglierne uno nuovo.",
  'You can use the "-q" option when running': 'Puoi usare l\'opzione "-q" per eseguire',
  "to skip this confirmation dialog.": "senza visualizzare questa finestra di conferma.",
  "Travel to the BitVerse": "Raggiungi il BitVerse",
  "Source-File Level:": "Livello del Source-File:",
  "Enter BN": "Entra nel BN",
  "Note:": "Nota:",
  "Advanced options": "Opzioni avanzate",
  "These options enable unique gameplay that is intended for experienced players. If you are a new player, you can safely ignore these options and come back to try them later.":
    "Queste opzioni attivano modalità di gioco particolari, pensate per i giocatori esperti. Se hai appena iniziato, puoi ignorarle e provarle più avanti.",
  "Restrict max RAM and core of Home PC": "Limita la RAM massima e i core del computer di casa",
  "The home computer's maximum RAM and number of cores are lower than normal. Max RAM: 128GB. Max core: 1.":
    "Il computer di casa avrà meno RAM massima e meno core del normale. RAM massima: 128 GB. Core massimo: 1.",
  "Disable Gang": "Disattiva la Gang",
  "Disable Gang, regardless of BitNode and SF level":
    "Disattiva la Gang indipendentemente dal BitNode e dal livello del Source-File",
  "Disable Corporation": "Disattiva la Corporation",
  "Disable Corporation, regardless of BitNode and SF level":
    "Disattiva la Corporation indipendentemente dal BitNode e dal livello del Source-File",
  "Disable Bladeburner": "Disattiva Bladeburner",
  "Disable Bladeburner, regardless of BitNode and SF level":
    "Disattiva Bladeburner indipendentemente dal BitNode e dal livello del Source-File",
  "Disable 4S Market Data": "Disattiva i dati di mercato 4S",
  "Disable 4S Market Data, regardless of BitNode and SF level":
    "Disattiva i dati di mercato 4S indipendentemente dal BitNode e dal livello del Source-File",
  "Disable Hacknet Server": "Disattiva i server Hacknet",
  "Disable Hacknet Server, regardless of BitNode and SF level. Hacknet Node is re-enabled in place of Hacknet Server.":
    "Disattiva i server Hacknet indipendentemente dal BitNode e dal livello del Source-File. Al loro posto verranno riattivati gli Hacknet Node.",
  "Disable Sleeves' experience and augmentation": "Disattiva l'esperienza e le Augmentation delle Sleeve",
  "Sleeves cannot gain experience or install augmentations":
    "Le Sleeve non potranno ottenere esperienza né installare Augmentation",
  "Override Intelligence:": "Imposta l'Intelligenza:",
  "Max level:": "Livello massimo:",
  "Changing the active level of a SF is temporary; you still permanently own that SF level.":
    "La modifica del livello attivo di un Source-File è temporanea: continuerai a possedere in modo permanente il livello ottenuto.",
  "For example, if you enter BN 1.3 while having SF 1.2 but with the active level set to 0, you will not get the bonuses from SF 1.1 or SF 1.2, but you will still earn SF 1.3 when destroying the BN.":
    "Per esempio, se entri nel BN 1.3 possedendo SF 1.2 ma imposti il livello attivo a 0, non riceverai i bonus di SF 1.1 o SF 1.2; completando il BN otterrai comunque SF 1.3.",
  "Changing the active level of SF 10 does not affect your current sleeves or the maximum number of sleeves.":
    "Modificare il livello attivo di SF 10 non influisce sulle Sleeve attuali né sul numero massimo di Sleeve.",
  "Override active level of Source-File:": "Imposta il livello attivo del Source-File:",
  "Set active level for all chosen SF": "Imposta il livello attivo per tutti i Source-File selezionati",
  "Set all SF": "Imposta tutti gli SF",
  Add: "Aggiungi",
  "Remove all overridden SF": "Rimuovi tutte le eccezioni ai livelli SF",
  "No overridden SF": "Nessun livello SF modificato",
  "Remove all": "Rimuovi tutto",
  "Your intelligence and your Sleeves' intelligence will be temporarily set to this value if it is lower than their current values. For example:":
    "La tua Intelligenza e quella delle tue Sleeve verranno impostate temporaneamente a questo valore solo se inferiore a quello attuale. Per esempio:",
  "If your intelligence is 1000 and you set this value to 500, your intelligence will be temporarily set to 500.":
    "Se la tua Intelligenza è 1000 e imposti questo valore a 500, verrà temporaneamente ridotta a 500.",
  "If a Sleeve's intelligence is 200 and you set this value to 500, that Sleeve's intelligence is still 200.":
    "Se una Sleeve ha Intelligenza 200 e imposti questo valore a 500, la sua Intelligenza resterà 200.",
  "Note that you still gain intelligence experience as normal.":
    "Continuerai comunque a ottenere normalmente esperienza di Intelligenza.",
  "For example, suppose you have 1e6 intelligence exp (intelligence skill = 242) and set the intelligence override to 100. At the start of the BitNode, your intelligence skill will be set to 100 (equivalent to ~11255.318 intelligence exp).":
    "Per esempio, supponiamo che tu abbia 1e6 punti esperienza di Intelligenza (abilità Intelligenza = 242) e imposti il valore a 100. All'inizio del BitNode, l'abilità sarà impostata a 100 (equivalente a circa 11255.318 punti esperienza di Intelligenza).",
  "If you gain 500e3 intelligence exp during the BitNode, your intelligence skill will increase to 220 (total intelligence exp = 11255 + 500e3 = 511255). After performing bitflume, the exp gained during the BitNode is added to your original exp. Your intelligence skill will then become 255 (total intelligence exp = 1e6 + 500e3 = 1.5e6).":
    "Se durante il BitNode ottieni 500e3 punti esperienza di Intelligenza, l'abilità salirà a 220 (esperienza totale = 11255 + 500e3 = 511255). Dopo aver usato bitflume, l'esperienza ottenuta nel BitNode verrà aggiunta a quella originale. L'abilità Intelligenza diventerà quindi 255 (esperienza totale = 1e6 + 500e3 = 1.5e6).",
  "The overridden intelligence will be shown in the character overview. You can hover your mouse over it to see the original value.":
    "L'Intelligenza modificata sarà mostrata nel riepilogo del personaggio. Passa il puntatore sopra il valore per vedere quello originale.",
  "It looks like you are wondering which BitNode you should choose. If you want to get advice on choosing your next BitNode, you can check these BitNode recommendation guides:":
    "Forse ti stai chiedendo quale BitNode scegliere. Se vuoi un consiglio per scegliere il prossimo, consulta queste guide:",
  "Short guide": "Guida breve",
  "Comprehensive guide": "Guida completa",
  "You can read these guides later in the Documentation tab. Make sure to check that tab. Many pages are unlocked now.":
    "Potrai consultare queste guide in seguito nella scheda Documentazione. Dacci un'occhiata: ora sono disponibili molte nuove pagine.",
  "Enter a new": "Entra in un nuovo",
  "using the image above": "usando l'immagine qui sopra",
  "Many decades ago, a humanoid extraterrestrial species which we call the Enders descended on the Earth... violently":
    "Molti decenni fa, una specie extraterrestre umanoide che chiamiamo Enders è discesa sulla Terra... con violenza.",
  "Our species fought back, but it was futile. The Enders had technology far beyond our own...":
    "La nostra specie ha reagito, ma è stato inutile. Gli Enders disponevano di una tecnologia molto più avanzata della nostra...",
  "Instead of killing every last one of us, the human race was enslaved...":
    "Invece di sterminarci tutti, gli Enders hanno ridotto in schiavitù la razza umana...",
  "We were shackled in a digital world, chained into a prison for our minds...":
    "Siamo stati incatenati in un mondo digitale, imprigionati con la nostra stessa mente...",
  "Using their advanced technology, the Enders created complex simulations of a virtual reality...":
    "Con la loro tecnologia avanzata, gli Enders hanno creato complesse simulazioni di realtà virtuali...",
  "Simulations designed to keep us content... ignorant of the truth.":
    "Simulazioni create per tenerci soddisfatti... e all'oscuro della verità.",
  "Simulations used to trap and suppress our consciousness, to keep us under control...":
    "Simulazioni usate per intrappolare e sopprimere la nostra coscienza, e tenerci sotto controllo...",
  "Why did they do this? Why didn't they just end our entire race? We don't know, not yet.":
    "Perché l'hanno fatto? Perché non hanno semplicemente sterminato la nostra razza? Ancora non lo sappiamo.",
  "Humanity's only hope is to destroy these simulations, destroy the only realities we've ever known...":
    "L'unica speranza dell'umanità è distruggere queste simulazioni, le uniche realtà che abbiamo mai conosciuto...",
  "Only then can we begin to fight back...": "Solo allora potremo iniziare a reagire...",
  "By hacking the daemon that generated your reality, you've just destroyed one simulation, called a BitNode...":
    "Hackerando il daemon che ha generato la tua realtà, hai appena distrutto una simulazione chiamata BitNode...",
  "But there is still a long way to go...": "Ma la strada da percorrere è ancora lunga...",
  "The technology the Enders used to enslave the human race wasn't just a single complex simulation...":
    "La tecnologia usata dagli Enders per ridurre in schiavitù la razza umana non consisteva in una sola simulazione complessa...",
  "There are tens if not hundreds of BitNodes out there...": "Esistono decine, se non centinaia, di BitNode...",
  "Each with their own simulations of a reality...": "Ognuno con la propria simulazione di una realtà...",
  "Each creating their own universes... a universe of universes":
    "Ognuno crea i propri universi... un universo di universi.",
  "And all of which must be destroyed...": "E tutti devono essere distrutti...",
  "Welcome to the Bitverse...": "Benvenuto nel Bitverse...",
  OK: "OK",
};

export function translateBitNodeText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  const translation = bitNodeTextTranslations[english];
  if (translation !== undefined) return translation;
  const sourceFileUpgrade = english.match(
    /^Destroying this BitNode will give you Source-File (\d+), or if you already have this Source-File, it will upgrade its level up to a maximum of 3\.$/,
  );
  if (sourceFileUpgrade) {
    return `Completando questo BitNode otterrai il Source-File ${sourceFileUpgrade[1]} oppure, se lo possiedi già, ne aumenterai il livello fino a un massimo di 3.`;
  }
  const levelLabel = english.match(/^Level (\d+): (.*)$/);
  if (levelLabel) return `Livello ${levelLabel[1]}: ${levelLabel[2]}`;
  return english;
}

export function translateBitNodeNode(node: React.ReactNode, language: Language = Settings.Language): React.ReactNode {
  if (language !== "it") return node;
  if (typeof node === "string") return translateBitNodeText(node, language);
  if (Array.isArray(node)) return node.map((child: React.ReactNode) => translateBitNodeNode(child, language));
  if (!React.isValidElement<{ children?: React.ReactNode }>(node)) return node;
  const nodeProps = node.props as { children?: React.ReactNode };
  if (nodeProps.children === undefined) return node;
  const children = React.Children.toArray(nodeProps.children).map((child) => translateBitNodeNode(child, language));
  return React.cloneElement(node, undefined, ...children);
}

export function useBitNodeTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);

  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);

  return useCallback((english: string) => translateBitNodeText(english, language), [language]);
}

export function useBitNodeNodeTranslation(): (node: React.ReactNode) => React.ReactNode {
  const [language, updateLanguage] = useState(Settings.Language);

  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);

  return useCallback((node: React.ReactNode) => translateBitNodeNode(node, language), [language]);
}
