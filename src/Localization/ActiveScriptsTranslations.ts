import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const activeScriptsTranslations: Record<string, string> = {
  Active: "Attivi",
  "Recently Killed": "Terminati di recente",
  "Recent Errors": "Errori recenti",
  "Suppress error modals (5 min)": "Nascondi le finestre degli errori (5 min)",
  "If this is set, no error modals will be shown for the next five minutes, and only log errors to the Recent Errors page.":
    "Se attivato, per i prossimi cinque minuti gli errori non verranno mostrati in finestre popup e saranno registrati nella pagina Errori recenti.",
  "Kill All Scripts": "Termina tutti gli script",
  "This page displays a list of all of your scripts that are currently running across every machine. It also provides information about each script's production. The scripts are categorized by the hostnames of the servers on which they are running.":
    "Questa pagina elenca gli script attualmente in esecuzione su tutte le macchine e mostra la produzione di ciascuno. Gli script sono raggruppati in base al nome host del server su cui vengono eseguiti.",
  "Servers/page:": "Server per pagina:",
  "Scripts/page:": "Script per pagina:",
  "Total production since last Augment Installation:": "Produzione totale dall'ultima installazione di Augmentation:",
  "Displaying scripts": "Script visualizzati",
  of: "di",
  "List of all recently killed scripts.": "Elenco degli script terminati di recente.",
  "Threads:": "Thread:",
  "Args:": "Argomenti:",
  "Online Time:": "Tempo online:",
  "Offline Time:": "Tempo offline:",
  "Total online production:": "Produzione online totale:",
  "Online production rate:": "Tasso di produzione online:",
  "Total offline production:": "Produzione offline totale:",
  "hacking exp": "esperienza di hacking",
  "hacking exp / sec": "esperienza di hacking / sec",
  LOG: "Log",
  "Killing script": "Terminazione dello script",
  died: "terminato",
  ago: "fa",
  Count: "Conteggio",
  Type: "Tipo",
  Message: "Messaggio",
  Script: "Script",
  Time: "Ora",
  Close: "Chiudi",
  "Errors Page": "Pagina degli errori",
  ERROR: "ERRORE",
  "Script:": "Script:",
  "PID:": "PID:",
  "View Script Logs": "Visualizza i log dello script",
  "Script Error": "Errore dello script",
  "Runtime Error": "Errore di runtime",
  "Syntax Error": "Errore di sintassi",
};

export function translateActiveScriptsText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  const translation = activeScriptsTranslations[english];
  if (translation !== undefined) return translation;
  const errorTab = english.match(/^Recent Errors \((\d+)\)$/);
  if (errorTab) return `Errori recenti (${errorTab[1]})`;
  const range = english.match(/^(\d+)-(\d+) of (\d+)$/);
  if (range) return `${range[1]}-${range[2]} di ${range[3]}`;
  const displaying = english.match(/^Displaying scripts (\d+)-(\d+) of (\d+)$/);
  if (displaying) return `Script visualizzati ${displaying[1]}-${displaying[2]} di ${displaying[3]}`;
  const missingScript = english.match(/^No recent script found with pid (.+)$/);
  if (missingScript) return `Nessuno script recente trovato con PID ${missingScript[1]}`;
  return english;
}

export function useActiveScriptsTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);
  return useCallback((english: string) => translateActiveScriptsText(english, language), [language]);
}
