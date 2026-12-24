import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const darknetMenuTranslations: Record<string, string> = {
  "Search:": "Cerca:",
  "(No results)": "(Nessun risultato)",
  "Search for server": "Cerca un server",
  "Darknet Docs": "Documentazione Darknet",
  "Perspective to view": "Prospettiva da visualizzare",
  "Manual UI": "Modalità manuale",
  "No scripts found": "Nessuno script trovato",
  "Not connected to lab": "Non connesso al lab",
  "Script/perspective to follow: ": "Script/prospettiva da seguire: ",
};

export function translateDarknetMenuText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  return darknetMenuTranslations[english] ?? english;
}

export function useDarknetMenuTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);
  return useCallback((english: string) => translateDarknetMenuText(english, language), [language]);
}
