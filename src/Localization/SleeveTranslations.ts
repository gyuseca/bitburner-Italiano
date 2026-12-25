import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const sleeveTranslations: Record<string, string> = {
  "Duplicate Sleeves are MK-V Synthoids (synthetic androids) into which your consciousness has been copied. In other words, these Synthoids contain a perfect duplicate of your mind.":
    "Gli Sleeve duplicati sono Synthoid MK-V (androidi sintetici) in cui è stata copiata la tua coscienza. In altre parole, questi Synthoid contengono una copia perfetta della tua mente.",
  "Sleeves can be used to perform different tasks simultaneously.":
    "Gli Sleeve possono svolgere attività diverse contemporaneamente.",
  "You enabled the \"Disable Sleeves' experience and augmentation\" option. Your sleeves will not gain experience, and they won't be able to install augmentations.":
    "Hai attivato l'opzione \"Disattiva l'esperienza e le Augmentation delle Sleeve\". I tuoi Sleeve non otterranno esperienza e non potranno installare Augmentation.",
  "More Stats": "Altre statistiche",
  "Insufficient funds": "Fondi insufficienti",
  Travel: "Viaggia",
  "Manage Augmentations": "Gestisci le Augmentation",
  "Set Task": "Imposta attività",
  "This sleeve is currently idle.": "Questo Sleeve è inattivo.",
  "This sleeve is currently supporting you in your bladeburner activities.":
    "Questo Sleeve ti sta supportando nelle attività Bladeburner.",
  "This sleeve is currently set to focus on shock recovery. This causes the Sleeve's shock to decrease at a faster rate.":
    "Questo Sleeve è stato assegnato al recupero dallo shock, che diminuirà più velocemente.",
  "This sleeve is currently set to synchronize with the original consciousness. This causes the Sleeve's synchronization to increase.":
    "Questo Sleeve è stato assegnato alla sincronizzazione con la coscienza originale, che aumenterà.",
  "This sleeve is currently attempting to infiltrate synthoid communities to generate additional contracts and operations.":
    "Questo Sleeve sta cercando di infiltrarsi nelle comunità Synthoid per ottenere contratti e operazioni aggiuntivi.",
  "This activity is less efficient the more sleeves are assigned to it.":
    "Questa attività è meno efficiente se vi assegni più Sleeve.",
  "Estimated success chance:": "Probabilità di successo stimata:",
  "Tasks Completed:": "Attività completate:",
  "Progress:": "Avanzamento:",
  "Success Rate:": "Probabilità di successo:",
  "This sleeve is currently attempting to perform": "Questo Sleeve sta tentando di svolgere",
  "This sleeve is currently attempting": "Questo Sleeve sta tentando",
  "This sleeve is currently doing": "Questo Sleeve sta svolgendo",
  for: "per",
  "This sleeve is currently working your job at": "Questo Sleeve sta svolgendo il tuo lavoro presso",
  "This sleeve is currently working out at": "Questo Sleeve si sta allenando presso",
  "This sleeve is currently studying at": "Questo Sleeve sta studiando presso",
  Earnings: "Guadagni",
  "(boosted by bonus time)": "(potenziati dal tempo bonus)",
  "Money:": "Denaro:",
  "Hacking Exp:": "Esperienza hacking:",
  "Strength Exp:": "Esperienza forza:",
  "Defense Exp:": "Esperienza difesa:",
  "Dexterity Exp:": "Esperienza destrezza:",
  "Agility Exp:": "Esperienza agilità:",
  "Charisma Exp:": "Esperienza carisma:",
  "Reputation:": "Reputazione:",
  City: "Città",
  HP: "HP",
  Hacking: "Hacking",
  Strength: "Forza",
  Defense: "Difesa",
  Dexterity: "Destrezza",
  Agility: "Agilità",
  Charisma: "Carisma",
  Intelligence: "Intelligenza",
  Shock: "Shock",
  Sync: "Sincronizzazione",
  Memory: "Memoria",
  "Hacking Level multiplier:": "Moltiplicatore livello di hacking:",
  "Hacking Experience multiplier:": "Moltiplicatore esperienza di hacking:",
  "Strength Level multiplier:": "Moltiplicatore livello di forza:",
  "Strength Experience multiplier:": "Moltiplicatore esperienza di forza:",
  "Defense Level multiplier:": "Moltiplicatore livello di difesa:",
  "Defense Experience multiplier:": "Moltiplicatore esperienza di difesa:",
  "Dexterity Level multiplier:": "Moltiplicatore livello di destrezza:",
  "Dexterity Experience multiplier:": "Moltiplicatore esperienza di destrezza:",
  "Agility Level multiplier:": "Moltiplicatore livello di agilità:",
  "Agility Experience multiplier:": "Moltiplicatore esperienza di agilità:",
  "Charisma Level multiplier:": "Moltiplicatore livello di carisma:",
  "Charisma Experience multiplier:": "Moltiplicatore esperienza di carisma:",
  "Faction Reputation Gain multiplier:": "Moltiplicatore reputazione ottenuta dalle fazioni:",
  "Company Reputation Gain multiplier:": "Moltiplicatore reputazione ottenuta dalle aziende:",
  "Salary multiplier:": "Moltiplicatore stipendio:",
  "Crime Money multiplier:": "Moltiplicatore guadagni dai crimini:",
  "Crime Success multiplier:": "Moltiplicatore successo dei crimini:",
  "Faction Reputation Gain": "Reputazione ottenuta dalle fazioni",
  "Company Reputation Gain": "Reputazione ottenuta dalle aziende",
  "Crime Success": "Successo dei crimini",
  "Bonus Time:": "Tempo bonus:",
  "Stats:": "Statistiche:",
  "Multipliers:": "Moltiplicatori:",
  "Have this sleeve travel to a different city. This affects the gyms and universities at which this sleeve can study. Traveling to a different city costs":
    "Sposta questo Sleeve in un'altra città. La destinazione determina le palestre e le università in cui potrà studiare. Il viaggio costa",
  ". It will also set your current sleeve task to idle.":
    ". Inoltre, l'attività attuale dello Sleeve verrà impostata su inattiva.",
  "You cannot afford to have this sleeve travel to another city":
    "Non hai abbastanza denaro per far viaggiare questo Sleeve in un'altra città.",
  "You can purchase augmentations for your Sleeves. These augmentations have the same effect as they would for you. You can only purchase augmentations that you unlocked through factions. If an augmentation is useless for Sleeves, it will not be available. Sleeves can install an augmentation without its prerequisites.":
    "Puoi acquistare Augmentation per i tuoi Sleeve: hanno lo stesso effetto che avrebbero su di te. Puoi acquistare solo Augmentation sbloccate tramite le fazioni. Le Augmentation che non hanno effetto sugli Sleeve non saranno disponibili. Gli Sleeve possono installare un'Augmentation senza averne i prerequisiti.",
  "When purchasing an augmentation for a Sleeve, it is immediately installed. This means that the Sleeve will immediately lose all of its stat experience.":
    "Quando acquisti un'Augmentation per uno Sleeve, viene installata immediatamente e lo Sleeve perde tutta l'esperienza accumulata nelle statistiche.",
  "Augmentations will appear below as they become available.": "Le Augmentation disponibili appariranno qui sotto.",
  "How do Duplicate Sleeves work?": "Come funzionano gli Sleeve duplicati?",
  "Duplicate Sleeves are essentially clones. You can use them to perform any work type action, such as working for a company/faction or committing a crime. Having sleeves perform these tasks earns you money, experience, and reputation.":
    "Gli Sleeve duplicati sono essenzialmente dei cloni. Possono svolgere qualsiasi tipo di attività, come lavorare per un'azienda o una fazione e commettere crimini. Facendoli lavorare otterrai denaro, esperienza e reputazione.",
  "Sleeves are their own individuals, which means they each have their own experience and stats.":
    "Ogni Sleeve è un individuo a sé e possiede esperienza e statistiche proprie.",
  "When a sleeve earns experience, it earns experience for itself, the player's original 'consciousness', as well as all of the player's other sleeves.":
    "Quando uno Sleeve ottiene esperienza, la guadagna per sé, per la coscienza originale del giocatore e per tutti gli altri Sleeve del giocatore.",
  "What is Synchronization (Sync)?": "Che cos'è la sincronizzazione (Sync)?",
  "Synchronization is a measure of how aligned your consciousness is with that of your Duplicate Sleeves. It is a numerical value between 1 and 100, and it affects how much experience is earned when the sleeve is performing a task.":
    "La sincronizzazione misura quanto la tua coscienza è allineata con quella degli Sleeve duplicati. È un valore da 1 a 100 e determina quanta esperienza si ottiene mentre uno Sleeve svolge un'attività.",
  "Let N be the sleeve's synchronization. When the sleeve earns experience by performing a task, both the sleeve and the player's original host consciousness earn N% of the amount of experience normally earned by the task. All of the player's other sleeves earn ((N/100)^2 * 100)% of the experience.":
    "Indichiamo con N la sincronizzazione dello Sleeve. Quando svolge un'attività, sia lo Sleeve sia la coscienza originale del giocatore ottengono N% dell'esperienza normalmente prevista. Tutti gli altri Sleeve del giocatore ottengono ((N/100)^2 * 100)% dell'esperienza.",
  "Synchronization can be increased by assigning sleeves to the 'Synchronize' task.":
    "Puoi aumentare la sincronizzazione assegnando agli Sleeve l'attività 'Sincronizzati'.",
  "What is Shock?": "Che cos'è lo shock?",
  "Sleeve shock is a measure of how much trauma the sleeve has due to being placed in a new body. It is a numerical value between 0 and 99, where 99 indicates full shock and 0 indicates no shock. Shock affects the amount of experience earned by the sleeve.":
    "Lo shock dello Sleeve misura il trauma causato dal trasferimento in un nuovo corpo. È un valore da 0 a 99: 99 indica shock massimo e 0 nessuno shock. Lo shock influisce sull'esperienza ottenuta dallo Sleeve.",
  "Sleeve shock slowly decreases over time. You can further increase the rate at which it decreases by assigning sleeves to the 'Shock Recovery' task.":
    "Lo shock dello Sleeve diminuisce lentamente nel tempo. Puoi accelerare il recupero assegnandogli l'attività 'Recupera dallo shock'.",
  "Why can't I work for this company or faction?": "Perché non posso lavorare per questa azienda o fazione?",
  "Only one of your sleeves can work for a given company/faction a time. To clarify further, if you have two sleeves they can work for two different companies/factions, but they cannot both work for the same company/faction.":
    "Solo uno dei tuoi Sleeve alla volta può lavorare per una determinata azienda o fazione. Se hai due Sleeve, possono lavorare per due aziende o fazioni diverse, ma non per la stessa.",
  "How do I buy Augmentations for my Sleeves?": "Come acquisto Augmentation per i miei Sleeve?",
  "Your Sleeve needs to have a Shock of 0 in order for you to buy Augmentations for it.":
    "Per acquistare Augmentation per uno Sleeve, il suo shock deve essere pari a 0.",
  "Why can't I buy the X Augmentation for my sleeve?":
    "Perché non posso acquistare l'Augmentation X per il mio Sleeve?",
  "Certain Augmentations, like Bladeburners-specific ones and NeuroFlux Governor, are not available for sleeves. You also need enough current reputation on some faction that offers that Augmentation.":
    "Alcune Augmentation, come quelle specifiche dei Bladeburners e NeuroFlux Governor, non sono disponibili per gli Sleeve. Inoltre, devi avere abbastanza reputazione attuale presso una fazione che offra l'Augmentation.",
  "Do sleeves get reset when installing Augmentations or switching BitNodes?":
    "Gli Sleeve vengono azzerati installando Augmentation o cambiando BitNode?",
  "Sleeves are reset when switching BitNodes, but not when installing Augmentations. However installing Augmentations on a sleeve does reset their stats.":
    "Gli Sleeve vengono azzerati quando cambi BitNode, ma non quando installi Augmentation. Tuttavia, installare Augmentation su uno Sleeve azzera le sue statistiche.",
  "What is Memory?": "Che cos'è la memoria?",
  "Sleeve memory dictates what a sleeve's synchronization will be when it's reset by switching BitNodes. For example, if a sleeve has a memory of 25, then when you switch BitNodes its synchronization will initially be set to 25, rather than 1.":
    "La memoria dello Sleeve determina il suo valore di sincronizzazione dopo il ripristino dovuto al cambio di BitNode. Per esempio, con una memoria pari a 25, cambiando BitNode la sincronizzazione iniziale sarà 25 invece di 1.",
  "Memory can only be increased by purchasing upgrades from The Covenant. It is a persistent stat, meaning it never gets resets back to 1. The maximum possible value for a sleeve's memory is 100.":
    "La memoria può aumentare solo acquistando potenziamenti da The Covenant. È una statistica permanente e non torna mai a 1. Il suo valore massimo è 100.",
  "What is bonus time?": "Che cos'è il tempo bonus?",
  "Sleeves accumulate bonus time when they idle or when you open the game after being offline. They use bonus time to reduce the time requirement of their tasks so that they can complete their tasks faster.":
    "Gli Sleeve accumulano tempo bonus quando sono inattivi o quando riapri il gioco dopo essere stato offline. Lo usano per ridurre la durata delle attività e completarle più velocemente.",
  "Bonus Time": "Tempo bonus",
  "Increased hacknet production": "Aumento della produzione Hacknet",
  "Crime success rate": "Probabilità di successo dei crimini",
  "Hack power": "Potenza di hack",
  "Strength, defense, dexterity, and agility levels": "Livelli di forza, difesa, destrezza e agilità",
  "Reputation gain": "Guadagno di reputazione",
  "Faster hack(), grow(), and weaken()": "hack(), grow() e weaken() più veloci",
  "Hacking level": "Livello di hacking",
  "Support main sleeve": "Supporta lo Sleeve principale",
  "Take on contracts": "Accetta contratti",
  "Infiltrate Synthoids": "Infiltrati tra i Synthoid",
};

export function translateSleeveText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  const translation = sleeveTranslations[english];
  if (translation !== undefined) return translation;

  const company = english.match(/^This sleeve is currently working your job at (.+)$/);
  if (company) return `${sleeveTranslations["This sleeve is currently working your job at"]} ${company[1]}`;
  const workLocation = english.match(/^This sleeve is currently (working out|studying) at (.+)$/);
  if (workLocation) {
    const phrase =
      workLocation[1] === "working out"
        ? sleeveTranslations["This sleeve is currently working out at"]
        : sleeveTranslations["This sleeve is currently studying at"];
    return `${phrase} ${workLocation[2]}`;
  }
  const rate = english.match(/^(.+) \/ sec$/);
  if (rate) return `${rate[1]} / s`;
  return english;
}

export function useSleeveTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);
  return useCallback((english: string) => translateSleeveText(english, language), [language]);
}
