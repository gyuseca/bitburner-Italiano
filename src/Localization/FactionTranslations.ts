import { CityName, CompanyName, FactionName } from "@enums";
import type { ReactNode } from "react";
import { Settings } from "../Settings/Settings";

type FactionInfoPart = "description" | "rumor";

const factionInfoTranslations: Partial<Record<FactionName, Partial<Record<FactionInfoPart, string>>>> = {
  [FactionName.Illuminati]: {
    description:
      "L'umanità non cambia mai. Per quanto la società diventi civilizzata, prima o poi ricade nel caos. E da quel caos, noi siamo la mano invisibile che la guida verso l'ordine.",
    rumor:
      "«...l'antica società segreta che controlla il mondo intero dall'ombra con la sua mano invisibile. Grazie alle loro ricchezze e abilità personali, si sono infiltrati in ogni grande governo, agenzia finanziaria e corporazione...»",
  },
  [FactionName.Daedalus]: {
    description: "Ieri obbedivamo ai re e chinavamo il capo davanti agli imperatori. Oggi ci inginocchiamo solo davanti alla verità.",
    rumor: "Segui il filo. Prendi il volo.",
  },
  [FactionName.TheCovenant]: {
    description:
      "Abbandona te stesso. Rinuncia alla tua vuota individualità per diventare parte di qualcosa di grande, di eterno. Diventa uno schiavo. Sottometti mente, corpo e anima. Solo allora potrai liberarti.\n\nSolo allora potrai scoprire l'immortalità.",
    rumor: `${FactionName.TheCovenant} offre un servizio esclusivo a chi ha raggiunto i limiti della propria forma fisica e desidera superarli.`,
  },
  [FactionName.ECorp]: {
    description: `La missione di ${FactionName.ECorp} è semplice: collegare il mondo di oggi alla tecnologia di domani. Grazie alla nostra vasta gamma di software legati a Internet e di hardware commerciale, ${FactionName.ECorp} rende le informazioni del mondo accessibili a tutti.`,
    rumor: `I dipendenti di alto livello di ${CompanyName.ECorp} possono accedere ad Augmentation di hacking proprietarie.`,
  },
  [FactionName.MegaCorp]: {
    description: `${FactionName.MegaCorp} fa ciò che nessun altro osa fare. Immaginiamo. Creiamo. Inventiamo. Diamo vita a ciò che gli altri non hanno mai nemmeno sognato. Su una scala senza precedenti, il nostro lavoro soddisfa il fabbisogno mondiale di cibo, acqua, energia e trasporti, in modi che nessun'altra azienda può eguagliare.\n\nNei nostri laboratori e nelle nostre fabbriche, e a stretto contatto con i clienti, ${FactionName.MegaCorp} sta inaugurando una nuova era per il mondo.`,
    rumor: `I dipendenti di alto livello di ${CompanyName.MegaCorp} possono accedere ad Augmentation biotecnologiche proprietarie.`,
  },
  [FactionName.BachmanAndAssociates]: {
    description: "Dove si incontrano Legge e Affari: è lì che ci trovi.\n\nIntuito giuridico. Istinto per gli affari. Esperienza innovativa.",
    rumor: `I dipendenti di alto livello di ${CompanyName.BachmanAndAssociates} possono accedere ad Augmentation proprietarie per la negoziazione.`,
  },
  [FactionName.BladeIndustries]: {
    description: "Le Augmentation sono salvezza.",
    rumor: `I dipendenti di alto livello di ${CompanyName.BladeIndustries} possono accedere ad Augmentation bioniche proprietarie.`,
  },
  [FactionName.NWO]: {
    description:
      "Gli esseri umani non desiderano davvero la libertà. Vogliono essere osservati, compresi e giudicati. Vogliono ricevere uno scopo e una direzione nella vita. Per questo hanno creato Dio. E per questo hanno creato la civiltà: non per libera scelta, ma per il bisogno di essere parte di strutture e significati più grandi.",
    rumor: `I dipendenti di alto livello di ${CompanyName.NWO} possono accedere ad Augmentation nanotecnologiche proprietarie.`,
  },
  [FactionName.ClarkeIncorporated]: {
    description: "La potenza del genoma, sbloccata.",
    rumor: `I dipendenti di alto livello di ${CompanyName.ClarkeIncorporated} possono accedere ad Augmentation neurotecnologiche proprietarie.`,
  },
  [FactionName.OmniTekIncorporated]: {
    description: "In poche parole, la nostra missione è progettare e costruire robot che facciano la differenza.",
    rumor: `I dipendenti di alto livello di ${CompanyName.OmniTekIncorporated} possono accedere ad Augmentation proprietarie per l'elaborazione dei dati.`,
  },
  [FactionName.FourSigma]: {
    description:
      `Il metodo scientifico è il modo migliore per affrontare gli investimenti: grandi strategie sostenute da grandi quantità di dati, guidate dal deep learning e da idee innovative, e perfezionate tramite iterazioni. Questa è ${FactionName.FourSigma}.`,
    rumor: `I dipendenti di alto livello di ${CompanyName.FourSigma} possono accedere a una gamma di Augmentation versatili.`,
  },
  [FactionName.KuaiGongInternational]: {
    description: "Sogna in grande. Lavora sodo. Fai la storia.",
    rumor: `I dipendenti di alto livello di ${CompanyName.KuaiGongInternational} possono accedere ad Augmentation dermatologiche proprietarie.`,
  },
  [FactionName.FulcrumSecretTechnologies]: {
    description:
      "L'organismo umano ha un innato desiderio di adorare. Per questo ha creato gli dèi. Se non fossero esistiti, sarebbe stato necessario inventarli. E ora possiamo farlo.",
    rumor: `I dipendenti di alto livello di ${CompanyName.FulcrumTechnologies} possono scoprire un sistema aziendale che dà accesso ad Augmentation proprietarie per le reti neurali.`,
  },
  [FactionName.BitRunners]: {
    description:
      "Le nostre vite sono controllate dai bit: tutte le nostre azioni, i nostri pensieri e le nostre informazioni personali. Tutto viene trasformato in bit, archiviato in bit e comunicato attraverso i bit. Nessuno può muoversi, vivere o agire senza usarli. E quando lo fa, lascia dietro di sé i propri bit: tracce, frammenti di informazioni apparentemente privi di significato. Ma questi bit possono essere ricostruiti, trasformati e usati.\n\nChi controlla i bit, controlla il mondo.",
    rumor: "Scappa verso le colline.",
  },
  [FactionName.TheBlackHand]: {
    description:
      "Il mondo, tanto timoroso di un governo forte, ora è senza governo. Esiste solo il potere: digitale, finanziario, tecnologico. E chi sta al vertice governa con una mano invisibile. Ha costruito una società in cui i ricchi diventano sempre più ricchi e tutti gli altri soffrono.\n\nTanto dolore. Tante vite. La loro oscurità deve finire.",
    rumor: "I.I.I.I",
  },
  [FactionName.NiteSec]: {
    rumor: `Un gruppo di hacker noto come ${FactionName.NiteSec} potrebbe reclutarti se dimostri le tue abilità di hacking.`,
  },
  [FactionName.CyberSec]: {
    description:
      "Internet è la prima cosa che abbiamo costruito senza comprenderla appieno: il più grande esperimento anarchico mai realizzato. Man mano che il mondo ne dipende sempre di più, la società si avvicina al caos totale. Noi esistiamo per proteggere la società, l'umanità e il mondo dal collasso imminente.",
    rumor: `Un gruppo di hacker noto come ${FactionName.CyberSec} ti inviterà a unirti a loro se dimostrerai le tue abilità di hacking sul loro server.`,
  },
  [FactionName.Aevum]: {
    description: "La città del silicio.",
    rumor: `I residenti benestanti di ${CityName.Aevum} potrebbero essere invitati a lavorare per la città del silicio.`,
  },
  [FactionName.Chongqing]: {
    description: "Servire il popolo.",
    rumor: `I residenti benestanti di ${CityName.Chongqing} potrebbero essere invitati a servire il popolo.`,
  },
  [FactionName.Ishima]: {
    description: "L'ordine dell'Asia orientale del futuro.",
    rumor: `I residenti benestanti di ${CityName.Ishima} potrebbero essere invitati a lavorare per l'ordine dell'Asia orientale del futuro.`,
  },
  [FactionName.NewTokyo]: {
    description: "La città mondiale dell'Asia.",
    rumor: `I residenti benestanti di ${CityName.NewTokyo} potrebbero essere invitati a lavorare per la città mondiale dell'Asia.`,
  },
  [FactionName.Sector12]: {
    description: "La città del futuro.",
    rumor: `I residenti benestanti di ${CityName.Sector12} potrebbero essere invitati a lavorare per la città del futuro.`,
  },
  [FactionName.Volhaven]: {
    description: "Benessere, onore e gloria.",
    rumor: `I residenti benestanti di ${CityName.Volhaven} potrebbero essere invitati a lavorare per il benessere, l'onore e la gloria della città.`,
  },
  [FactionName.SpeakersForTheDead]: {
    description: "È meglio regnare all'inferno che servire in paradiso.",
    rumor: "«Lo sappiamo.»",
  },
  [FactionName.TheDarkArmy]: {
    description: "Al mondo non importa cosa sia giusto o sbagliato. Gli importa solo del potere.",
    rumor: `Una spietata organizzazione criminale con base a ${CityName.Chongqing}.`,
  },
  [FactionName.TheSyndicate]: {
    description: "L'onore ti trattiene.",
    rumor: "Un'organizzazione criminale d'élite che opera nell'emisfero occidentale.",
  },
  [FactionName.Silhouette]: {
    description:
      "Le corporazioni hanno riempito il vuoto di potere lasciato dal collasso dei governi occidentali. Il problema è che sono diventate così grandi che non sai per chi lavorano. E se lavori per una di queste corporazioni, non sai nemmeno per chi lavori davvero.\n\nQuesto è terrore: terrore, paura e corruzione. Tutto nasce nel sistema e dal sistema viene perpetuato.",
    rumor: "I dirigenti aziendali con la giusta flessibilità morale potrebbero essere invitati a scoprire per chi lavorano davvero.",
  },
  [FactionName.Tetrads]: {
    description: "Seguire il mandato del Cielo e percorrere la Via.",
    rumor: "Una famigerata organizzazione criminale dell'Asia orientale.",
  },
  [FactionName.SlumSnakes]: {
    description: `${FactionName.SlumSnakes} dominano!`,
    rumor: `Graffito visto nei bassifondi: «${FactionName.SlumSnakes} dominano!»`,
  },
  [FactionName.TianDiHui]: {
    description: "Obbedire al Cielo e agire con rettitudine.",
    rumor: "Una società d'onore cinese il cui motto è: «Obbedire al Cielo e agire con rettitudine.»",
  },
  [FactionName.Bladeburners]: {
    description:
      "Peccato che non vivranno. Ma, a pensarci bene, chi è destinato a vivere per sempre?\n\nPuoi ottenere reputazione presso i Bladeburners solo completando contratti e operazioni.",
    rumor: `La ${CompanyName.NSA} vorrebbe parlarti quando sarai pronto.`,
  },
  [FactionName.ChurchOfTheMachineGod]: {
    rumor: `A ${CityName.Chongqing} sta per succedere qualcosa.`,
  },
  [FactionName.ShadowsOfAnarchy]: {
    description:
      "Il governo è controllato dalle corporazioni che abbiamo lasciato divorarlo. Per liberare il mondo dalle sue catene, gli dèi ci concedono la loro forza.",
    rumor: "Le tue attività di infiltrazione hanno attirato l'attenzione.",
  },
};

const factionTextTranslations: Record<string, string> = {
  "You received a faction invitation.": "Hai ricevuto un invito da una fazione.",
  "Would you like to join": "Vuoi unirti a",
  "Joining this faction will prevent you from joining its enemies until you next install augmentations.":
    "Unirti a questa fazione ti impedirà di unirti alle fazioni nemiche fino alla prossima installazione di Augmentation.",
  "is enemies with:": "è in conflitto con:",
  Join: "Unisciti",
  "Decide later": "Decidi più tardi",
  Back: "Indietro",
  "Back to Factions": "Torna alle fazioni",
  "You have not joined": "Non hai ancora aderito a",
  "You have not joined yet!": "Non hai ancora aderito a questa fazione!",
  "Hacking Contracts": "Contratti di hacking",
  "Field Work": "Lavoro sul campo",
  "Security Work": "Servizio di sicurezza",
  "Purchase Augmentations": "Compra Augmentation",
  "Perform work/carry out assignments for your faction to help further its cause! By doing so, you will earn reputation for your faction. You will also gain reputation passively over time, although at a very slow rate.":
    "Svolgi incarichi per sostenere la causa della tua fazione! Otterrai reputazione e ne guadagnerai anche passivamente nel tempo, seppure molto lentamente.",
  "Note that the passive reputation gain is disabled in some BitNodes.":
    "In alcuni BitNode la reputazione passiva non aumenta.",
  "Earning reputation will allow you to purchase augmentations through this faction, which are powerful upgrades that enhance your abilities.":
    "La reputazione ti permetterà di comprare Augmentation da questa fazione: potenti potenziamenti che migliorano le tue capacità.",
  "Complete hacking contracts for your faction. Your effectiveness, which determines how much reputation you gain for this faction, is based completely on your hacking skill. You will gain hacking exp.":
    "Completa contratti di hacking per la tua fazione. La tua efficacia, che determina quanta reputazione guadagni, dipende interamente dalla tua abilità di hacking. Otterrai esperienza di hacking.",
  "Carry out field missions for your faction. Your effectiveness, which determines how much reputation you gain for this faction, is based on all of your stats equally. You will gain exp for all stats.":
    "Svolgi missioni sul campo per la tua fazione. La tua efficacia, che determina quanta reputazione guadagni, dipende in egual misura da tutte le tue statistiche. Otterrai esperienza per tutte le statistiche.",
  "Serve in a security detail for your faction. Your effectiveness, which determines how much reputation you gain for this faction, is based on your combat stats and your hacking skill. You will gain exp for all combat stats and hacking.":
    "Presta servizio di sicurezza per la tua fazione. La tua efficacia, che determina quanta reputazione guadagni, dipende dalle statistiche di combattimento e dall'abilità di hacking. Otterrai esperienza per tutte le statistiche di combattimento e per l'hacking.",
  "As your reputation with this faction rises, you will unlock augmentations, which you can purchase to enhance your abilities.":
    "Aumentando la reputazione con questa fazione sbloccherai Augmentation da comprare per potenziare le tue capacità.",
  "This Faction is enemies with:": "Questa fazione è in conflitto con:",
  "Joining this Faction will prevent you from joining its": "Unirti a questa fazione ti impedirà di unirti alle fazioni",
  "enemies until you next install augmentations.": "nemiche fino alla prossima installazione di Augmentation.",
  "Throughout the game you may receive invitations from factions. There are many different factions, and each faction has different criteria for determining its potential members. Joining a faction and furthering its cause is crucial to progressing in the game and unlocking endgame content.":
    "Nel corso del gioco potresti ricevere inviti dalle fazioni. Ogni fazione ha criteri diversi per scegliere i propri membri. Unirti a una fazione e sostenerne la causa è fondamentale per progredire e sbloccare i contenuti di fine gioco.",
  "Some factions are developing special campaigns for researching breakthrough technology or executing initiatives. Some campaigns may be complete, while others remain unfinished. Explore them now, and return later if a campaign is not yet complete to see what unfolds.":
    "Alcune fazioni stanno portando avanti campagne speciali per sviluppare tecnologie rivoluzionarie o realizzare iniziative. Alcune campagne sono complete, altre sono ancora in corso. Esplorale e, se una non è ancora completa, torna più avanti per scoprire come prosegue.",
  "This Faction offers field work": "Questa fazione offre lavoro sul campo",
  "This Faction offers hacking work": "Questa fazione offre lavoro di hacking",
  "This Faction offers security work": "Questa fazione offre servizio di sicurezza",
  Details: "Dettagli",
  Augments: "Augmentation",
  "Join!": "Unisciti!",
  "Rumored Faction": "Fazione di cui si parla",
  "You have a gang with this Faction": "Hai una gang con questa fazione",
  "This is a special Faction": "Questa è una fazione speciale",
  "Augmentations left": "Augmentation rimanenti",
  Factions: "Fazioni",
  "Faction Invitations": "Inviti delle fazioni",
  "Your Gang": "La tua gang",
  "Your Factions": "Le tue fazioni",
  favor: "favore",
  rep: "rep.",
  "You have not yet joined any Factions.": "Non hai ancora aderito a nessuna fazione.",
  "No Augmentations left": "Nessuna Augmentation rimanente",
  "Share RAM": "Condividi RAM",
  Rumors: "Voci",
  "Special Campaign": "Campagna speciale",
  None: "Nessuna",
  "Insufficient funds": "Fondi insufficienti",
  "Invalid donate amount entered!": "Importo della donazione non valido.",
  "Donation amount": "Importo della donazione",
  donate: "Dona",
  "Invalid RAM amount.": "Quantità di RAM non valida.",
  "Not enough RAM.": "RAM insufficiente.",
  Share: "Condividi",
  "Execute the formation plan": "Attua il piano di formazione",
  "Create Gang": "Crea una gang",
  "Manage Gang": "Gestisci la gang",
  "You already created a gang with another faction": "Hai già creato una gang con un'altra fazione",
  "Create a gang for this Faction. Gangs will earn you money and faction reputation":
    "Crea una gang per questa fazione. Le gang ti faranno guadagnare denaro e reputazione presso la fazione.",
  "Manage a gang for this Faction. Gangs will earn you money and faction reputation":
    "Gestisci una gang per questa fazione. Le gang ti faranno guadagnare denaro e reputazione presso la fazione.",
  "Research": "Ricerca",
  "Create a gang": "Crea una gang",
  "Cancel": "Annulla",
  "yet!": "ancora!",
  "This will prevent you from creating a Gang with any other Faction until the BitNode is destroyed or abandoned. It will also reset your reputation with":
    "Non potrai creare una gang con un'altra fazione finché il BitNode non sarà completato o abbandonato. Inoltre, la tua reputazione presso",
  "Other than hacking vs combat and name, there are no differences between gangs.":
    "A parte la distinzione tra hacking e combattimento e il nome, le gang non presentano altre differenze.",
  "The tension between our faction and its rivals has been rising. The leader plans to form a specialized group under your command to strengthen our position by improving our standing and expanding our resources.":
    "La tensione tra la nostra fazione e le rivali è cresciuta. Il capo vuole creare un gruppo specializzato sotto il tuo comando per rafforzare la nostra posizione, migliorando la reputazione e ampliando le risorse.",
  "Each time you attempt to execute the plan, it is abruptly interrupted for reasons no one can explain. You receive the same distorted message every time:":
    "Ogni volta che provi ad attuare il piano, questo viene interrotto bruscamente per ragioni inspiegabili. Ricevi sempre lo stesso messaggio distorto:",
  "The Beginning of True Immortality": "L'inizio della vera immortalità",
  "You tried your best to help the research team, but this research isn't making any progress.":
    "Hai fatto del tuo meglio per aiutare il gruppo di ricerca, ma il progetto non sta facendo progressi.",
  "Maybe this research can only be completed in BitNode 10?": "Forse questa ricerca può essere completata solo nel BitNode 10?",
  "Research data is always randomly corrupted for unknown reasons, and a weird message is sent to you every time it happens:":
    "I dati della ricerca vengono corrotti casualmente per ragioni sconosciute e, ogni volta che accade, ricevi uno strano messaggio:",
  "Purchase & Upgrade Duplicate Sleeves": "Acquista e potenzia gli Sleeve duplicati",
  "Purchase Duplicate Sleeves and upgrades. These are permanent!": "Acquista Sleeve duplicati e potenziamenti. Sono permanenti!",
  "Would you like to create a new Gang with": "Vuoi creare una nuova gang con",
  "is a COMBAT gang and its members will have different tasks than in HACKING gangs. Compared to hacking gangs, progression with a combat gang can be more difficult as territory management is more important. However, well-managed combat gangs can progress faster than hacking ones.":
    "è una gang di COMBATTIMENTO: i suoi membri avranno incarichi diversi da quelli delle gang di HACKING. Rispetto alle gang di hacking, progredire con una gang di combattimento può essere più difficile, perché la gestione del territorio è più importante. Tuttavia, una gang di combattimento ben gestita può progredire più rapidamente.",
  "is a HACKING gang and its members will have different tasks than in COMBAT gangs. Compared to combat gangs, progression with a hacking gang is slower but more straightforward as territory warfare is not as important.":
    "è una gang di HACKING: i suoi membri avranno incarichi diversi da quelli delle gang di COMBATTIMENTO. Rispetto alle gang di combattimento, progredire con una gang di hacking è più lento ma più lineare, perché il controllo del territorio è meno importante.",
  "It will also reset your reputation with": "Inoltre, azzererà la tua reputazione presso",
  "Gain reputation by completing contracts and operations.": "Ottieni reputazione completando contratti e operazioni.",
  "Open Bladeburner headquarters": "Apri il quartier generale dei Bladeburner",
  "Open Stanek's Gift": "Apri il Dono di Stanek",
  "Stanek's Gift is a powerful augmentation that powers up the stat you chose to boost. Gaining reputation with the Church of the Machine God can only be done by charging the gift.":
    "Il Dono di Stanek è una potente Augmentation che potenzia la statistica scelta. Puoi guadagnare reputazione presso la Church of the Machine God solo caricando il Dono.",
  "can only gain reputation by infiltrating.": "può guadagnare reputazione solo tramite le infiltrazioni.",
  "Many cultures predict an end to humanity in the near future, a final Armageddon that will end the world; but we disagree.":
    "Molte culture prevedono una prossima fine dell'umanità, un Armageddon definitivo che distruggerà il mondo. Noi non siamo d'accordo.",
  "You just donated": "Hai appena donato",
  "to": "a",
  "to gain": "per ottenere",
  "reputation.": "di reputazione.",
  "This donation will result in": "Questa donazione ti farà ottenere",
  "reputation gain": "di reputazione",
  "Unlock donations at": "Sblocca le donazioni raggiungendo",
  "favor with": "di favore presso",
  "You can share free RAM of your home computer with your factions to get a bonus multiplier for reputation gain. Each time you share your free RAM, you get a boost for":
    "Puoi condividere la RAM libera del computer di casa con le tue fazioni per ottenere un bonus alla reputazione. Ogni volta che condividi RAM, ricevi un potenziamento per",
  "seconds. After that, you lose the boost and get back your shared RAM. You can share free RAM of other servers that you have admin rights to by using the ns.share() API.":
    "secondi. Poi il bonus termina e la RAM ti viene restituita. Puoi condividere la RAM libera anche di altri server di cui hai i diritti di amministratore usando l'API ns.share().",
  "Free RAM on home computer:": "RAM libera sul computer di casa:",
  "Current bonus:": "Bonus attuale:",
  "Bonus with": "Bonus con",
  "RAM shared via this tool is rounded down to the nearest multiple of 4.": "La RAM condivisa con questo strumento viene arrotondata per difetto al multiplo di 4 più vicino.",
  "For example, a value of 18 GB results in 16 GB.": "Per esempio, 18 GB diventano 16 GB.",
  "You will have": "Avrai",
  "faction favor after installing an Augmentation.": "di favore presso la fazione dopo aver installato un'Augmentation.",
  "r = Total faction reputation": "r = reputazione totale presso la fazione",
  "Reputation:": "Reputazione:",
  "Faction favor increases the rate at which you earn reputation for this faction by 1% per favor. Faction favor is gained whenever you install an Augmentation. The amount of favor you gain depends on the total amount of reputation you earned with this faction across all resets.":
    "Il favore della fazione aumenta dell'1% per punto il tasso con cui guadagni reputazione presso di essa. Ottieni favore ogni volta che installi un'Augmentation. La quantità dipende dalla reputazione totale accumulata presso questa fazione prima dei reset.",
  "r = Reputation gain": "r = guadagno di reputazione",
  "Favor:": "Favore:",
  "Purchase an additional Sleeve. These Duplicate Sleeves are permanent (they persist through BitNodes). You can purchase a total of":
    "Acquista uno Sleeve aggiuntivo. Gli Sleeve duplicati sono permanenti (persistono anche dopo aver completato un BitNode). Puoi acquistarne al massimo",
  "from": "dalla fazione",
  "Purchase -": "Acquista -",
  "You can also purchase upgrades for your Sleeves. These upgrades are also permanent.":
    "Puoi anche acquistare potenziamenti per i tuoi Sleeve. Anche questi potenziamenti sono permanenti.",
  "Upgrade Memory of Sleeve": "Potenzia la memoria dello Sleeve",
  "Purchase a memory upgrade for your sleeve. Note that a sleeve's max memory is 100 (current:":
    "Acquista un potenziamento della memoria dello Sleeve. La memoria massima di uno Sleeve è 100 (attuale:",
  "Amount of memory to purchase (must be an integer):": "Quantità di memoria da acquistare (deve essere un numero intero):",
  "Purchase memory": "Acquista memoria",
  "Purchase": "Acquista",
  "You already have a gang.": "Hai già una gang.",
  "Gang is disabled by advanced options.": "La gang è disattivata nelle opzioni avanzate.",
  "You do not have Source-File 2.": "Non possiedi il Source-File 2.",
  "Unable to meet the gang karma requirement.": "Non soddisfi il requisito di karma per creare una gang.",
  "You must be in BitNode 10 to purchase sleeves.": "Devi trovarti nel BitNode 10 per acquistare Sleeve.",
  "You must be in BitNode 10 to purchase sleeves' memory upgrade.":
    "Devi trovarti nel BitNode 10 per potenziare la memoria degli Sleeve.",
  "Invalid amount of upgrade:": "Quantità di potenziamento non valida:",
  "The max memory of a sleeve is 100.": "La memoria massima di uno Sleeve è 100.",
};

export function translateFactionInfoText(factionName: FactionName, part: FactionInfoPart, english: ReactNode): ReactNode {
  if (Settings.Language !== "it") return english;
  return factionInfoTranslations[factionName]?.[part] ?? english;
}

export function translateFactionText(english: string): string {
  if (Settings.Language !== "it") return english;
  const translation = factionTextTranslations[english];
  if (translation !== undefined) return translation;

  const patterns: [RegExp, string][] = [
    [
      /^Faction '(.+)' does not have the '(.+)' augmentation\.$/,
      "La fazione '$1' non offre l'Augmentation '$2'.",
    ],
    [
      /^You can't purchase augmentations from '(.+)' because you aren't a member\.$/,
      "Non puoi acquistare Augmentation da '$1' perché non fai parte della fazione.",
    ],
    [/^You already purchased the '(.+)' augmentation\.$/, "Hai già acquistato l'Augmentation '$1'."],
    [/^You already installed the '(.+)' augmentation\.$/, "Hai già installato l'Augmentation '$1'."],
    [
      /^You must first purchase or install (.+) before you can purchase this one\.$/,
      "Prima di acquistare questa Augmentation devi acquistare o installare: $1.",
    ],
    [/^You don't have enough money to purchase (.+)\.$/, "Non hai abbastanza denaro per acquistare $1."],
    [
      /^You don't have enough faction reputation to purchase (.+)\.$/,
      "Non hai abbastanza reputazione presso la fazione per acquistare $1.",
    ],
    [
      /^You purchased (.+)\. Its enhancements will not take effect until they are installed\. To install your augmentations, go to the 'Augmentations' tab on the left-hand navigation menu\. Purchasing additional augmentations will now be more expensive\.$/,
      "Hai acquistato $1. I suoi effetti entreranno in vigore solo dopo l'installazione. Per installare le Augmentation, apri la scheda 'Augmentations' nel menu di navigazione a sinistra. Ora acquistare altre Augmentation costerà di più.",
    ],
    [/^Would you like to create a new Gang with (.+)\?$/, "Vuoi creare una nuova gang con $1?"],
    [/^(.+) does not allow creating a gang\. You can only do that with (.+)\.$/, "$1 non permette di creare una gang. Puoi farlo solo con: $2."],
    [/^You are not a member of (.+)\.$/, "Non fai parte della fazione $1."],
    [/^You must be a member of (.+) to purchase sleeves\.$/, "Devi far parte di $1 per acquistare Sleeve."],
    [/^You already have the maximum amount of sleeves purchasable from (.+)\.$/, `Hai già raggiunto il numero massimo di Sleeve acquistabili da $1.`],
    [/^You must have at least (.+) to buy this sleeve\.$/, "Devi avere almeno $1 per acquistare questo Sleeve."],
    [/^You must be a member of (.+) to purchase sleeves' memory upgrade\.$/, "Devi far parte di $1 per potenziare la memoria degli Sleeve."],
    [/^Invalid amount of upgrade: (.+)\. The max memory of a sleeve is 100\.$/, "Quantità di potenziamento non valida: $1. La memoria massima di uno Sleeve è 100."],
    [/^You must have at least (.+) to buy this sleeve's memory upgrade\.$/, "Devi avere almeno $1 per potenziare la memoria dello Sleeve."],
    [/^Upgrade Memory of Sleeve (.+)$/, "Potenzia la memoria dello Sleeve $1"],
    [/^Purchase (.+) memory$/, "Acquista $1 punti memoria"],
    [/^The "Disable Sleeves' experience and augmentation" option was enabled\. You cannot purchase augmentations for your sleeves\.$/,
      "È attiva l'opzione \"Disattiva esperienza e Augmentation degli Sleeve\". Non puoi acquistare Augmentation per i tuoi Sleeve."],
    [/^You must reduce the sleeve shock to 0\. The current shock is (.+)\.$/, "Devi ridurre lo shock dello Sleeve a 0. Il livello attuale è $1."],
    [/^You must have at least (.+)\.$/, "Devi avere almeno $1."],
    [/^This sleeve already has "(.+)" augmentation\.$/, "Questo Sleeve possiede già l'Augmentation \"$1\"."],
    [/^"(.+)" is not in the list of purchasable augmentations\.$/, "\"$1\" non è nell'elenco delle Augmentation acquistabili."],
  ];
  for (const [pattern, value] of patterns) {
    if (pattern.test(english)) return english.replace(pattern, value);
  }
  return english;
}

export function translateFactionInvitation(english: string): string {
  return translateFactionText(english);
}

export function translateFactionRequirement(english: string): string {
  if (Settings.Language !== "it") return english;
  const exact: Record<string, string> = {
    "An extensive criminal record": "Fedina penale molto lunga",
    "A criminal reputation": "Reputazione criminale",
    "A disregard for the law": "Disprezzo per la legge",
    "A history of violence": "Storia di violenza",
    "Street cred": "Rispetto per strada",
    "All combat skills level": "Tutte le abilità di combattimento al livello",
    "CTO, CFO, or CEO of a company": "CTO, CFO o CEO di un'azienda",
    "Complete an infiltration": "Completa un'infiltrazione",
    "(unsatisfiable)": "(impossibile da soddisfare)",
    "No augmentations installed": "Nessuna Augmentation installata",
  };
  if (exact[english]) return exact[english];

  const patterns: [RegExp, string][] = [
    [/^Backdoor access to (.+) server$/, "Accesso backdoor al server $1"],
    [/^Employed at (.+)$/, "Impiegato presso $1"],
    [/^(.+) reputation with (.+)$/, "$1 di reputazione presso $2"],
    [/^Employed as a (.+)$/, "Impiegato come $1"],
    [/^Not working for the (.+)$/, "Non lavorare per $1"],
    [/^(.+) augmentations installed$/, "$1 Augmentation installate"],
    [/^Have (.+)$/, "Disponibilità di $1"],
    [/^([A-Z][a-z]+) level ([0-9]+)$/, "Livello $1: $2"],
    [/^All combat skills level ([0-9]+)$/, "Tutte le abilità di combattimento al livello $1"],
    [/^([0-9]+) people killed$/, "$1 persone uccise"],
    [/^Located in (.+)$/, "Ti trovi a $1"],
    [/^Located in (.+) or (.+)$/, "Ti trovi a $1 o $2"],
    [/^Total Hacknet RAM of (.+)$/, "RAM totale di Hacknet: $1"],
    [/^Total Hacknet cores of (.+)$/, "Core totali di Hacknet: $1"],
    [/^Total Hacknet levels of (.+)$/, "Livelli totali di Hacknet: $1"],
    [/^Rank ([0-9]+) in the Bladeburner Division$/, "Grado $1 nella divisione Bladeburner"],
    [/^Not In BitNode ([0-9]+)$/, "Non nel BitNode $1"],
    [/^In BitNode ([0-9]+) or have SourceFile ([0-9]+)$/, "Nel BitNode $1 oppure possiedi il Source-File $2"],
    [/^In BitNode (.+) or have SourceFile (.+)$/, "Nel BitNode $1 oppure possiedi il Source-File $2"],
    [/^In BitNode ([0-9]+)$/, "Nel BitNode $1"],
    [/^Investigate the dilapidated church in (.+)$/, "Esplora la chiesa in rovina a $1"],
    [/^Have the file '(.+)'$/, "Possiedi il file '$1'"],
  ];
  for (const [pattern, translation] of patterns) {
    if (pattern.test(english)) {
      return english.replace(pattern, translation).replace(/, or /g, ", oppure ").replace(/ or /g, " oppure ").replace(/ and /g, " e ");
    }
  }
  return english
    .replace(/, or /g, ", oppure ")
    .replace(/ or /g, " oppure ")
    .replace(/ and /g, " e ")
    .replace(/^Not /, "Non ");
}

