import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const goTranslations: Record<string, string> = {
  "IPvGO Subnet": "Subnet IPvGO",
  Status: "Stato",
  History: "Cronologia",
  "How to Play": "Come si gioca",
  "No AI": "Nessuna IA",
  White: "Bianco",
  Black: "Nero",
  You: "Tu",
  "IPvGO Scoring Explanation": "Spiegazione del punteggio IPvGO",
  'IPvGO uses one of the oldest scoring systems in Go, "area scoring", rather than "territory scoring" later popularized by Japan. All stones are alive unless captured, chains that could be dead are not automatically captured after the game, and prisoners are not calculated. The displayed score is always the ending score if both players pass.':
    'IPvGO usa uno dei sistemi di punteggio più antichi del Go, il "punteggio area", invece del "punteggio territorio" reso popolare in seguito dal Giappone. Tutte le pietre sono considerate vive finché non vengono catturate; le catene potenzialmente morte non vengono catturate automaticamente alla fine della partita e le pietre prigioniere non vengono conteggiate. Il punteggio mostrato è quello finale se entrambi i giocatori passano.',
  "This scoring ruleset was chosen for its simplicity to teach and to calculate, rather than using territory scoring shortcuts designed to make physical games quicker.":
    "Questo sistema è stato scelto perché è semplice da spiegare e calcolare, invece di usare le scorciatoie del punteggio territorio pensate per velocizzare le partite sulla scacchiera.",
  'Territory scoring relies heavily on all players having a clear understanding of which chains on the board will be "alive" or "dead" given future perfect play. It is much more complicated to implement, and requires a much deeper knowledge of Go for new players, and for their IPvGO automation scripts.':
    'Il punteggio territorio richiede che tutti i giocatori sappiano stabilire quali catene sulla scacchiera saranno "vive" o "morte" con una partita perfetta. È molto più complesso da implementare e richiede ai nuovi giocatori e ai loro script di automazione IPvGO una conoscenza più approfondita del Go.',
  'In most cases the winner, and the difference in score between players, comes out to be the same in both scoring systems, but in area scoring you "show your work" and prove that something is alive or dead, and gives opportunities for the player to capitalize on the computer\'s mistakes (or vice versa).':
    'Nella maggior parte dei casi, il vincitore e il margine di punteggio sono gli stessi con entrambi i sistemi. Con il punteggio area, però, bisogna "dimostrare" quali gruppi sono vivi o morti, dando al giocatore l\'opportunità di sfruttare gli errori del computer (e viceversa).',
  "In late 2070, the .org bubble burst, and most of the newly-implemented IPvGO 'net collapsed overnight. Since then, various factions have been fighting over small subnets to control their computational power. These subnets are very valuable in the right hands, if you can wrest them from their current owners.":
    "Alla fine del 2070 scoppiò la bolla .org e gran parte della neonata rete IPvGO collassò in una notte. Da allora, diverse fazioni si contendono piccole subnet per controllarne la potenza di calcolo. Se riuscirai a sottrarle agli attuali proprietari, saranno molto preziose.",
  "(For details about how to automate with the API, and for a working starter script, visit the":
    "(Per sapere come automatizzare il gioco con l'API e trovare uno script iniziale funzionante, consulta la sezione",
  " section of the in-game documentation.)": " della documentazione integrata nel gioco.)",
  " page in the documentation tab.": " nella scheda della documentazione.",
  "How to take over IPvGO Subnets": "Come conquistare le subnet IPvGO",
  "Your goal is to control more": "Il tuo obiettivo è controllare più",
  "empty nodes": "nodi vuoti",
  "open nodes": "nodi vuoti",
  "in the subnet than the faction currently holding it, by surrounding those open nodes with your routers.":
    "nella subnet rispetto alla fazione che la controlla, circondando quei nodi con i tuoi router.",
  "This faction will also get a few points as a home-field advantage in the subnet, and to balance the player's advantage of having the first move.":
    "Questa fazione riceve alcuni punti come vantaggio sul proprio territorio, per compensare il vantaggio della prima mossa del giocatore.",
  "This faction has placed a few routers to defend their subnet already.":
    "Questa fazione ha già piazzato alcuni router per difendere la propria subnet.",
  "Practice on a subnet where you place both colors of routers, or play as white against your IPvGO script.":
    "Allenati su una subnet piazzando router di entrambi i colori oppure gioca con il Bianco contro il tuo script IPvGO.",
  "The Netburners faction are a mysterious group with only the most tenuous control over their subnets. Concentrating mainly on their hacknet server business, IPvGO is not their main strength.":
    "I Netburners sono un gruppo misterioso con un controllo molto debole sulle proprie subnet. Si concentrano soprattutto sulla loro attività di server Hacknet, quindi IPvGO non è il loro punto di forza.",
  "The Slum Snakes faction are a small-time street gang who turned to organized crime using their subnets. They are known to use long router chains snaking across the subnet to encircle territory.":
    "Gli Slum Snakes sono una gang di strada che si è dedicata al crimine organizzato sfruttando le proprie subnet. Usano lunghe catene di router che serpeggiano nella subnet per circondare il territorio.",
  "The Black Hand faction is a black-hat hacking group who uses their subnets to launch targeted DDOS attacks. They are famous for their unrelenting aggression, surrounding and strangling any foothold their opponents try to establish.":
    "La Black Hand è un gruppo di hacker black-hat che usa le proprie subnet per lanciare attacchi DDoS mirati. È nota per la sua aggressività incessante: circonda e soffoca ogni punto d'appoggio che gli avversari cercano di stabilire.",
  "The faction known as Tetrads prefers to get up close and personal. Their combat style excels at circling around and cutting through their opponents, both on and off of the subnets.":
    "La fazione nota come Tetrads preferisce lo scontro ravvicinato. Il suo stile di combattimento è efficace nell'accerchiare e sopraffare gli avversari, dentro e fuori dalle subnet.",
  "Not much is known about this shadowy faction. They do not easily let go of subnets that they control, and are known to lease IPvGO cycles in exchange for reputation among other factions.":
    "Si sa poco di questa fazione enigmatica. Non cede facilmente le subnet che controlla ed è nota per affittare cicli IPvGO in cambio di reputazione presso altre fazioni.",
  "The Illuminati are thought to only exist in myth. Said to always have prepared defenses in their IPvGO subnets. Provoke them at your own risk.":
    "Si pensa che gli Illuminati esistano solo nei miti. Si dice che abbiano sempre difese pronte nelle loro subnet IPvGO. Provocali a tuo rischio.",
  "What you have seen is only the shadow of the truth. It's time to leave the cave.":
    "Quello che hai visto è solo l'ombra della verità. È ora di uscire dalla caverna.",
  "Each turn you place a router in an empty node (or pass). The router will connect to your adjacent routers, forming networks. A network's remaining open ports are indicated by lines heading out towards the empty nodes adjacent to the network.":
    "A ogni turno piazzi un router in un nodo vuoto (oppure passi). Il router si collega a quelli adiacenti, formando reti. Le porte aperte rimaste a una rete sono indicate dalle linee dirette verso i nodi vuoti vicini.",
  "If a group of routers no longer is connected to any empty nodes, they will experience intense packet loss and be removed from the subnet. Make sure you ALWAYS have access to several empty nodes in each of your networks! A network with only one remaining open port will start to fade in and out, because it is at risk of being destroyed.":
    "Se un gruppo di router non è più collegato ad alcun nodo vuoto, subirà una grave perdita di pacchetti e verrà rimosso dalla subnet. Assicurati SEMPRE che ciascuna delle tue reti abbia accesso a più nodi vuoti! Una rete con una sola porta aperta inizierà a lampeggiare perché rischia di essere distrutta.",
  "You also can use your routers to limit your opponent's access to empty nodes as much as possible. Cut a network off from any empty nodes, and their entire group of routers will be removed!":
    "Puoi anche usare i tuoi router per limitare il più possibile l'accesso dell'avversario ai nodi vuoti. Se isoli una rete da tutti i nodi vuoti, l'intero gruppo di router verrà rimosso!",
  "Winning the Subnet": "Vincere la subnet",
  "The game ends when all of the open nodes on the subnet are completely surrounded by a single color, or when both players pass consecutively.":
    "La partita termina quando tutti i nodi vuoti della subnet sono circondati da un solo colore oppure quando entrambi i giocatori passano consecutivamente.",
  "Once the subnet is fully claimed, each player will get one point for each empty node they fully surround on the subnet, plus a point for each router they have. You can use the edge of the board along with your routers to fully surround and claim empty nodes.":
    "Quando la subnet è completamente conquistata, ogni giocatore ottiene un punto per ciascun nodo vuoto che ha circondato e un punto per ogni router posseduto. Puoi usare il bordo della scacchiera insieme ai tuoi router per circondare e conquistare i nodi vuoti.",
  'White will also get a few points (called "komi") as a home-field advantage in the subnet, and to balance black\'s advantage of having the first move.':
    'Il Bianco riceve anche alcuni punti (il "komi") come vantaggio sul proprio territorio, per compensare il vantaggio del Nero che muove per primo.',
  "Any territory you control at the end of the game will award you stat multiplier bonuses. Winning the node will increase the amount gained, but is not required.":
    "Alla fine della partita, ogni territorio controllato ti assegna bonus ai moltiplicatori delle statistiche. Vincere la subnet aumenta il bonus, ma non è necessario.",
  "Two wins in a row against an opponent will give you": "Due vittorie consecutive contro un avversario ti daranno",
  "rep converted to favor with that faction (up to a max of":
    "di reputazione convertita in favore per quella fazione (fino a un massimo di",
  "reputation converted to favor with that faction (up to a max of":
    "di reputazione convertita in favore per quella fazione (fino a un massimo di",
  "reputation), if you are a member of that faction.": "di reputazione), se fai parte della fazione.",
  "The rep is immediately applied as favor, meaning it will increase reputation gain right away without needing an install.":
    "La reputazione viene convertita immediatamente in favore, aumentando subito i guadagni di reputazione senza dover installare Augmentation.",
  "For experienced Go players: IPvGO uses the old traditional Go score rules, area scoring, rather than the Japanese territory scoring that was popular in the mid-21st century. All stones are alive and count towards score unless captured during the game. Chains that could be dead are not automatically captured after the game, and prisoners are not calculated. This was chosen for its simplicity to teach and to calculate, rather than using the territory scoring shortcuts designed to make physical games quicker.":
    "Per chi conosce già il Go: IPvGO usa il vecchio sistema tradizionale del punteggio area, non il punteggio territorio giapponese diffuso a metà del XXI secolo. Tutte le pietre sono vive e contano ai fini del punteggio, a meno che non vengano catturate durante la partita. Le catene potenzialmente morte non vengono catturate automaticamente alla fine e le pietre prigioniere non vengono conteggiate. Questo sistema è stato scelto perché semplice da spiegare e calcolare, invece delle scorciatoie del punteggio territorio pensate per velocizzare le partite sulla scacchiera.",
  "Special Rule Details": "Dettagli delle regole speciali",
  "* Because these subnets have fallen into disrepair, they are not always perfectly square. Dead areas, such as the top-left corner in the example above, are not part of the subnet. They do not count as territory, and do not provide open ports to adjacent routers.":
    "* Poiché queste subnet sono in rovina, non sono sempre perfettamente quadrate. Le aree morte, come l'angolo in alto a sinistra nell'esempio, non fanno parte della subnet, non contano come territorio e non forniscono porte aperte ai router adiacenti.",
  "* You cannot suicide your own routers by cutting off access to their last remaining open node. You also cannot suicide a router by placing it in a node that is completely surrounded by your opponent's routers.":
    "* Non puoi sacrificare i tuoi router isolandoli dall'ultimo nodo vuoto accessibile. Non puoi nemmeno sacrificare un router piazzandolo in un nodo completamente circondato dai router avversari.",
  "* There is one exception to the suicide rule: You can place a router on ANY node if it would capture any of the opponent's routers.":
    "* C'è un'eccezione alla regola del suicidio: puoi piazzare un router in QUALSIASI nodo se così catturi uno o più router avversari.",
  "* You cannot repeat previous board states. This rule prevents infinite loops of capturing and re-capturing. This means that in some cases you cannot immediately capture an enemy network that is flashing and vulnerable.":
    "* Non puoi ripetere una configurazione precedente della scacchiera. Questa regola impedisce cicli infiniti di catture e ricatture. In alcuni casi, quindi, non puoi catturare subito una rete avversaria lampeggiante e vulnerabile.",
  "Note that you CAN re-capture eventually, but you must play somewhere else on the board first, to make the overall board state different.":
    "Puoi comunque ricatturare in seguito, ma prima devi giocare in un altro punto della scacchiera per modificarne la configurazione complessiva.",
  Strategy: "Strategia",
  '* You can place routers and look at the board state via the "ns.go" api. For more details, go to the':
    '* Puoi piazzare router e osservare la scacchiera tramite l\'API "ns.go". Per ulteriori dettagli, consulta la',
  "page in the documentation tab.": "pagina nella scheda della documentazione.",
  "* If a network surrounds a single empty node, the opponent can eventually capture it by filling in that node. However, if your network has two separate empty nodes inside of it, the suicide rule prevents the opponent from filling up either of them. This means your network cannot be captured! Try to build your networks to surround several different empty nodes, and avoid filling in your network's empty nodes when possible.":
    "* Se una rete circonda un solo nodo vuoto, l'avversario può catturarla occupando quel nodo. Se invece la rete racchiude due gruppi distinti di nodi vuoti, la regola del suicidio impedisce all'avversario di occuparli: la rete non può essere catturata. Cerca di circondare più gruppi di nodi vuoti ed evita di riempirli.",
  "* Pay attention to when a network of routers has only one or two open ports to empty spaces! That is your opportunity to defend your network, or capture the opposing faction's.":
    "* Fai attenzione alle reti con una o due sole porte aperte verso gli spazi vuoti: è il momento di difendere la tua rete o catturare quella avversaria.",
  "* Every faction has a different style, and different weaknesses. Try to identify what they are good and bad at doing.":
    "* Ogni fazione ha uno stile e punti deboli diversi. Cerca di capire in cosa è forte e in cosa è vulnerabile.",
  "* The best way to learn strategies is to experiment and find out what works!":
    "* Il modo migliore per imparare le strategie è sperimentare e scoprire cosa funziona!",
  "* This game is Go with slightly simplified scoring. For more rule details and strategies try":
    "* Questo gioco è una versione del Go con un sistema di punteggio leggermente semplificato. Per altre regole e strategie, prova la",
  "The Way to Go interactive guide.": "guida interattiva The Way to Go.",
  "Current Subnet:": "Subnet attuale:",
  "Summary of All Subnet Boosts:": "Riepilogo di tutti i bonus delle subnet:",
  Faction: "Fazione",
  Effect: "Effetto",
  "Previous Subnet:": "Subnet precedente:",
  "Faction Stats:": "Statistiche delle fazioni:",
  "Wins:": "Vittorie:",
  " (Black / White)": " (Nero / Bianco)",
  "Current winstreak": "Serie di vittorie attuale",
  " for black": " del Nero",
  "Highest winstreak": "Serie di vittorie più lunga",
  "Captured nodes:": "Nodi conquistati:",
  "Node power:": "Potenza dei nodi:",
  "Rep converted to favor\nfrom winstreaks:": "Reputazione convertita in favore\ncon le serie di vittorie:",
  "Rep converted to favor": "Reputazione convertita in favore",
  "from winstreaks:": "con le serie di vittorie:",
  "(max)": "(massimo)",
  "Bonus:": "Bonus:",
  "The total number of empty points and routers <br /> you took control of, across all subnets":
    "Numero totale di nodi vuoti e router conquistati in tutte le subnet",
  "Node power is what stat bonuses scale from, and is gained on each completed subnet. <br />It is calculated from the number of nodes you control, multiplied by modifiers for the <br />opponent difficulty, if you won or lost, and your current winstreak.":
    "La potenza dei nodi determina i bonus alle statistiche e si ottiene completando le subnet. Si calcola moltiplicando il numero di nodi controllati per i modificatori della difficoltà dell'avversario, dell'esito della partita e della serie di vittorie attuale.",
  "Two wins in a row against an opponent will give you rep converted to favor with that faction, if you are a member of that faction. The reputation is immediately applied as favor, meaning it will increase reputation gain right away without needing an install.":
    "Due vittorie consecutive contro un avversario ti assegnano reputazione convertita in favore per la sua fazione, se ne fai parte. La conversione è immediata e aumenta subito i guadagni di reputazione, senza dover installare Augmentation.",
  "The total number of empty points and routers you took control of on this subnet":
    "Numero totale di nodi vuoti e router che hai conquistato in questa subnet",
  "The difficulty multiplier for this opponent faction": "Moltiplicatore di difficoltà della fazione avversaria",
  "The total stat multiplier gained via your current node power.":
    "Moltiplicatore totale delle statistiche ottenuto con la potenza attuale dei nodi.",
  "Owned Empty Nodes:": "Nodi vuoti controllati:",
  "Routers placed:": "Router piazzati:",
  "Komi:": "Komi:",
  "Total score:": "Punteggio totale:",
  "Komi represents the current faction's home-field advantage on this subnet, <br /> to balance the first-move advantage that the player with the black routers has.":
    "Il komi rappresenta il vantaggio sul proprio territorio della fazione che controlla la subnet e compensa il vantaggio della prima mossa del giocatore con i router neri.",
  "Subnet power gained:": "Potenza della subnet ottenuta:",
  "Nodes Captured:": "Nodi conquistati:",
  "Difficulty Multiplier:": "Moltiplicatore di difficoltà:",
  "Win Streak:": "Serie di vittorie:",
  "Loss Streak:": "Serie di sconfitte:",
  "Win Streak Multiplier:": "Moltiplicatore serie di vittorie:",
  "Loss Streak Multiplier:": "Moltiplicatore serie di sconfitte:",
  "Consecutive wins award progressively higher multipliers for node power. Coming back from a loss streak also gives an extra bonus.":
    "Le vittorie consecutive aumentano progressivamente il moltiplicatore della potenza dei nodi. Anche riprendersi da una serie di sconfitte assegna un bonus.",
  "Node power gained:": "Potenza dei nodi ottenuta:",
  "Total node power:": "Potenza totale dei nodi:",
  "Your total node power from all subnets": "Potenza totale dei nodi ottenuta da tutte le subnet",
  "Winstreak Bonus: ": "Bonus serie di vittorie: ",
  "New Total Bonus: ": "Nuovo bonus totale: ",
  "reputation converted to favor": "di reputazione convertita in favore",
  "increased hacknet production": "aumento della produzione Hacknet",
  "crime success rate": "probabilità di successo dei crimini",
  "hack power": "potenza di hack",
  "strength, defense, dexterity, and agility levels": "livelli di forza, difesa, destrezza e agilità",
  "reputation gain": "guadagno di reputazione",
  "faster hack(), grow(), and weaken()": "hack(), grow() e weaken() più veloci",
  "hacking level": "livello di hacking",
  "Game complete!": "Partita conclusa!",
  "Black wins!": "Vince il Nero!",
  "White wins!": "Vince il Bianco!",
  "You win!": "Hai vinto!",
  "Winner: ": "Vincitore: ",
  "Score Explanation": "Spiegazione del punteggio",
  "New Subnet": "Nuova subnet",
  "Place a router to begin!": "Piazza un router per iniziare!",
  'Currently showing a past board state. Please disable "Show previous move" to continue.':
    'È visualizzata una configurazione precedente della scacchiera. Disattiva "Mostra mossa precedente" per continuare.',
  "It is not your turn to play.": "Non è il tuo turno.",
  "The game is complete, please reset to continue.": "La partita è conclusa. Reimpostala per continuare.",
  "Invalid move: ": "Mossa non valida: ",
  "The opponent passes their turn; It is now your turn to move.": "L'avversario passa; ora tocca a te.",
  "Find New Subnet": "Trova una nuova subnet",
  "End Game": "Termina la partita",
  "View Final Score": "Visualizza il punteggio finale",
  "Waiting for opponent": "In attesa dell'avversario",
  "Pass Turn": "Passa il turno",
  "Subnet owner: ": "Proprietario della subnet: ",
  "Handicap:": "Vantaggio iniziale:",
  "Komi: ": "Komi: ",
  "Traditional Go look": "Aspetto tradizionale del Go",
  "Show stones and grid as if it was a standard Go board":
    "Mostra pietre e griglia come su una normale scacchiera da Go",
  "Show previous move": "Mostra la mossa precedente",
  "Show the board as it was before the last move": "Mostra la scacchiera com'era prima dell'ultima mossa",
  "Hit 'Reset' to try again": "Premi 'Reimposta' per riprovare",
  "Game complete": "Partita conclusa",
  "That node is offline; a piece cannot be placed there": "Quel nodo è offline: non puoi piazzarci una pedina",
  "That node is already occupied by a piece": "Quel nodo è già occupato da una pedina",
  "It is illegal to repeat prior board states": "Non puoi ripetere una configurazione precedente della scacchiera",
  "It is illegal to cause your own pieces to be captured": "Non puoi causare la cattura delle tue pedine",
  "The game is over": "La partita è terminata",
  "Invalid move": "Mossa non valida",
  "Correct! With no open ports, the white routers are destroyed. Now you surround and control the empty nodes in the bottom-right.":
    "Esatto! Senza porte aperte, i router bianchi vengono distrutti. Ora circondi e controlli i nodi vuoti in basso a destra.",
  "Unfortunately the white routers still touch at least one empty node. Hit 'Reset' to try again.":
    "I router bianchi sono ancora collegati ad almeno un nodo vuoto. Premi 'Reimposta' per riprovare.",
  "Correct! Now the network touches three empty nodes instead of one, making it much harder to cut them off.":
    "Esatto! Ora la rete è collegata a tre nodi vuoti invece che a uno, quindi è molto più difficile isolarla.",
  "Unfortunately your network can still be cut off from all empty ports in just one move by white. Hit 'Reset' to try again.":
    "Il Bianco può ancora isolare la tua rete da tutte le porte vuote con una sola mossa. Premi 'Reimposta' per riprovare.",
  "Correct! Now the network touches two empty nodes instead of one, making it much harder to cut them off.":
    "Esatto! Ora la rete è collegata a due nodi vuoti invece che a uno, quindi è molto più difficile isolarla.",
  "Incorrect. Your left network can still be cut off from empty ports in just one move. Also, you blocked one of your only open ports from your right network!":
    "Non è corretto. La rete a sinistra può ancora essere isolata dalle porte vuote con una sola mossa. Inoltre hai bloccato una delle poche porte aperte della rete a destra!",
  "Correct! Now that your network surrounds empty nodes in multiple different areas, it is impossible for the network to be captured by white because of the suicide rule (unless you fill in your own empty nodes!).":
    "Esatto! Ora la rete circonda nodi vuoti in più aree, quindi il Bianco non può catturarla a causa della regola del suicidio (a meno che tu non riempia i tuoi nodi vuoti!).",
  "Incorrect. The black network still only touches one group of open nodes. (Hint: Try dividing up the bottom open-node group.) Hit 'Reset' to try again.":
    "Non è corretto. La rete nera è ancora collegata a un solo gruppo di nodi vuoti. (Suggerimento: prova a dividere il gruppo in basso.) Premi 'Reimposta' per riprovare.",
  "Invalid move: You cannot suicide your routers by placing them with no access to any empty ports.":
    "Mossa non valida: non puoi sacrificare i tuoi router piazzandoli senza accesso a porte vuote.",
  "CHALLENGE: This white network on the bottom is vulnerable! Click on the board to place a router. Capture some white pieces by cutting off their access to any empty nodes.":
    "SFIDA: la rete bianca in basso è vulnerabile! Fai clic sulla scacchiera per piazzare un router. Cattura alcune pedine bianche impedendo loro di raggiungere nodi vuoti.",
  "CHALLENGE: Your routers are in trouble! They only have one open port. Save the black network by connecting them to more empty nodes.":
    "SFIDA: i tuoi router sono in pericolo, hanno una sola porta aperta! Salva la rete nera collegandola ad altri nodi vuoti.",
  "CHALLENGE: Save the black network on the left! Connect the network to more than one empty node.":
    "SFIDA: salva la rete nera a sinistra! Collegala a più di un nodo vuoto.",
  "CHALLENGE: The black routers are only connected to one empty-node group. Place a router such that they are connected to TWO empty node groups instead.":
    "SFIDA: i router neri sono collegati a un solo gruppo di nodi vuoti. Piazza un router in modo da collegarli a DUE gruppi distinti.",
  Reset: "Reimposta",
};

export function translateGoText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  const translation = goTranslations[english];
  if (translation !== undefined) return translation;
  const score = english.match(/^Score: Black: (.+) White: (.+)$/);
  if (score) return `Punteggio: Nero: ${score[1]} Bianco: ${score[2]}`;
  const winner = english.match(/^Winner: (.+)$/);
  if (winner) return `Vincitore: ${winner[1]}`;
  const bonus = english.match(
    /^(.+?) (increased hacknet production|crime success rate|hack power|strength, defense, dexterity, and agility levels|reputation gain|faster hack\(\), grow\(\), and weaken\(\)|hacking level)$/,
  );
  if (bonus) return `${bonus[1]} ${goTranslations[bonus[2]]}`;
  if (english.startsWith("Invalid move: ")) {
    const validity = english.slice("Invalid move: ".length);
    return `Mossa non valida: ${goTranslations[validity] ?? validity}`;
  }
  return english;
}

export function useGoTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);
  return useCallback((english: string) => translateGoText(english, language), [language]);
}
