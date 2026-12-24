import { FactionName, MessageFilename } from "@enums";
import { Settings } from "../Settings/Settings";

const messageTranslations: Partial<Record<MessageFilename, string>> = {
  [MessageFilename.Jumper0]:
    "So che puoi percepirlo. So che lo stai cercando. È per questo che passi notte dopo notte al computer.\n\n" +
    "È reale, l'ho visto. E posso aiutarti a trovarlo. Ma non adesso. Non sei ancora pronto.\n\n" +
    "Usa questo programma per seguire i tuoi progressi.\n\n" +
    "Il programma fl1ght.exe è stato aggiunto al tuo computer di casa.\n\n" +
    "-jump3R",
  [MessageFilename.Jumper1]:
    `Presto sarai contattato da un gruppo di hacker noto come ${FactionName.CyberSec}. ` +
    "Possono aiutarti nella tua ricerca.\n\n" +
    "Dovresti unirti a loro, conquistare il loro favore e sfruttarli per ottenere le loro Augmentation. " +
    "Ma non fidarti di loro. Non sono quello che sembrano. Nessuno lo è.\n\n" +
    "-jump3R",
  [MessageFilename.Jumper2]:
    "Non cercare di salvare il mondo. Non c'è alcun mondo da salvare. " +
    "Se vuoi trovare la verità, preoccupati solo di te stesso. Etica e morale ti porteranno alla morte.\n\n" +
    `Tieni d'occhio il gruppo di hacker noto come ${FactionName.NiteSec}.\n\n-jump3R`,
  [MessageFilename.Jumper3]:
    "Devi imparare a camminare prima di poter correre. E devi correre prima di poter volare. " +
    `Cerca ${FactionName.TheBlackHand}.\n\nI.I.I.I\n\n-jump3R`,
  [MessageFilename.Jumper4]:
    "Per trovare ciò che cerchi, devi comprendere i bit. I bit sono ovunque intorno a noi. " +
    `I ${FactionName.BitRunners} ti aiuteranno.\n\n-jump3R`,
  [MessageFilename.CyberSecTest]:
    "Ti abbiamo tenuto d'occhio. Le tue abilità sono davvero notevoli, ma stai sprecando il tuo talento. " +
    "Unendoti a noi potrai mettere a frutto le tue capacità e migliorare il mondo. " +
    "Potremo aiutarti a raggiungere il tuo pieno potenziale. Ma prima devi superare il nostro test: " +
    "trova e installa la backdoor sul nostro server.\n\n" +
    `-${FactionName.CyberSec}`,
  [MessageFilename.NiteSecTest]:
    "Si dice che i governi e le multinazionali corrotti governino il mondo. Forse è così. " +
    "Ma sai chi temono davvero tutti? Persone come noi. Non possono nascondersi da noi, " +
    "né combattere ombre e idee con i proiettili.\n\n" +
    "Unisciti a noi e anche gli altri ti temeranno. Trova e installa la backdoor sul nostro server, " +
    "avmnite-02h. Ti ricontatteremo.\n\n" +
    `-${FactionName.NiteSec}`,
  [MessageFilename.BitRunnersTest]:
    "Sappiamo cosa stai facendo. Sappiamo cosa ti spinge. Sappiamo cosa cerchi.\n\n" +
    "Possiamo aiutarti a trovare le risposte.\n\nrun4theh111z",
};

const popupTranslations: Record<string, string> = {
  "Message received from unknown sender:": "Messaggio ricevuto da un mittente sconosciuto:",
  "This message was saved as": "Questo messaggio è stato salvato come",
  "onto your home computer.": "sul computer di casa.",
};

export function translateMessage(filename: MessageFilename, english: string): string {
  return Settings.Language === "it" ? (messageTranslations[filename] ?? english) : english;
}

export function translateMessagePopup(english: string): string {
  return Settings.Language === "it" ? (popupTranslations[english] ?? english) : english;
}
