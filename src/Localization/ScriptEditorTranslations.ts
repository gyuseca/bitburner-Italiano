import { useCallback, useEffect, useState } from "react";
import { Settings, type Language } from "../Settings/Settings";
import { LanguageChanged } from "./Localization";

const scriptEditorTranslations: Record<string, string> = {
  Options: "Opzioni",
  Beautify: "Formatta",
  Save: "Salva",
  Terminal: "Terminale",
  Run: "Esegui",
  "NS API documentation": "Documentazione API NS",
  "Static RAM costs of individual functions used by this script. Calling `ns.ramOverride()` with a constant number as the first statement in your script will override the value here, as well.":
    "Costo RAM statico delle singole funzioni usate dallo script. Se la prima istruzione dello script è una chiamata a `ns.ramOverride()` con un numero costante, il valore visualizzato verrà sostituito.",
  "Customize Editor theme": "Personalizza il tema dell'editor",
  "Hover over input boxes for more information": "Passa il puntatore sui campi per visualizzare altre informazioni",
  "Use light theme as base": "Usa il tema chiaro come base",
  "If enabled, the vs light theme will be used as the theme base, otherwise, vs-dark will be used.":
    "Se attivato, il tema chiaro vs sarà usato come base; altrimenti verrà usato vs-dark.",
  "If enabled, the": "Se attivato, il",
  "light theme will be used as the theme base, otherwise,": "tema chiaro sarà usato come base; altrimenti verrà usato",
  "will be used.": "come tema.",
  UI: "Interfaccia",
  Syntax: "Sintassi",
  "Background color": "Colore di sfondo",
  "Current line and minimap background color": "Colore di sfondo della riga corrente e della minimappa",
  "Base text color": "Colore del testo",
  "Popup background color": "Colore di sfondo dei popup",
  "Background color for selected item in popup": "Colore di sfondo dell'elemento selezionato nei popup",
  "Popup border color": "Colore del bordo dei popup",
  "Background color of highlighted text": "Colore di sfondo del testo evidenziato",
  "Numbers, function names, and other key vars": "Numeri, nomi di funzione e altre variabili importanti",
  Keywords: "Parole chiave",
  Strings: "Stringhe",
  "Regexp literals as well as escapes within strings": "Espressioni regolari e sequenze di escape nelle stringhe",
  Constants: "Costanti",
  Entities: "Entità",
  "'this', 'ns', types, and tags": "'this', 'ns', tipi e tag",
  "Netscript functions and constructors": "Funzioni e costruttori Netscript",
  Errors: "Errori",
  Comments: "Commenti",
  "import / export theme": "Importa/esporta tema",
  "Reset to default": "Ripristina predefinito",
  "Edit custom theme": "Modifica tema personalizzato",
  "Theme: ": "Tema: ",
  "Custom theme": "Tema personalizzato",
  "Indent using spaces: ": "Indenta con spazi: ",
  "Tab size: ": "Dimensione tabulazione: ",
  "Auto-detect indentation: ": "Rileva automaticamente il rientro: ",
  "Word wrap: ": "A capo automatico: ",
  Off: "Disattivato",
  On: "Attivato",
  dark: "scuro",
  light: "chiaro",
  Bounded: "Limitato",
  "Word Wrap Column": "Colonna a capo automatico",
  line: "linea",
  block: "blocco",
  underline: "sottolineato",
  "line-thin": "linea sottile",
  "block-outline": "blocco contornato",
  "underline-thin": "sottolineato sottile",
  blink: "intermittente",
  smooth: "graduale",
  phase: "a fase",
  expand: "espansivo",
  solid: "continuo",
  "Font family: ": "Tipo di carattere: ",
  "Font size: ": "Dimensione carattere: ",
  "Enable font ligatures: ": "Abilita legature del carattere: ",
  "Cursor style: ": "Stile del cursore: ",
  "Cursor blinking: ": "Lampeggiamento del cursore: ",
  "Run Beautify on Save: ": "Formatta al salvataggio: ",
  "Enable Sticky Scroll: ": "Abilita scorrimento fisso: ",
  "Enable Minimap: ": "Abilita minimappa: ",
  "Autosave on focus change: ": "Salva automaticamente quando cambia il focus: ",
  "Overwrite editor content with saved file content":
    "Sostituisci il contenuto dell'editor con quello del file salvato",
  "Search Open Scripts": "Cerca tra gli script aperti",
  "This file is on a non-home server. You will lose all files on non-home servers when they are deleted or recreated (install augmentations, soft reset, deleted by NS APIs, etc.).":
    "Questo file si trova su un server diverso da home. I file sui server non-home vengono persi quando questi vengono eliminati o ricreati (installazione di Augmentation, soft reset, eliminazione tramite API NS e simili).",
  "No open files": "Nessun file aperto",
  "Use nano FILENAME in the terminal to open files": "Usa nano FILENAME nel Terminale per aprire i file",
  "Registers are empty": "I registri sono vuoti",
  "N/A": "N/D",
  "RAM: Unknown Error": "RAM: errore sconosciuto",
  "Unknown Error": "Errore sconosciuto",
  "Syntax Error": "Errore di sintassi",
  "Import Error": "Errore di importazione",
  "Invalid server": "Server non valido",
  "Don't change the script name for now.": "Per ora non modificare il nome dello script.",
  "Please copy and paste the code from the tutorial!": "Copia e incolla il codice del tutorial.",
  "Possible infinite loop, await something. If this is a false positive, use `// @ignore-infinite` to suppress.":
    "Possibile ciclo infinito: usa await. Se è un falso positivo, aggiungi `// @ignore-infinite` per nascondere l'avviso.",
  "You saved a file on a non-home server!": "Hai salvato un file su un server diverso da home.",
};

export function translateScriptEditorText(english: string, language: Language = Settings.Language): string {
  if (language !== "it") return english;
  const translation = scriptEditorTranslations[english];
  if (translation !== undefined) return translation;
  const cannotRun = english.match(/^Cannot run (.+)\. It is not a script\.$/);
  if (cannotRun) return `Impossibile eseguire ${cannotRun[1]}: non è uno script.`;
  const serverNotFound = english.match(/^Server (.+) does not exist\.?$/);
  if (serverNotFound) return `Il server ${serverNotFound[1]} non esiste`;
  const savePrompt = english.match(/^Do you want to save changes to (.+) on (.+)\?$/);
  if (savePrompt) return `Vuoi salvare le modifiche a ${savePrompt[1]} su ${savePrompt[2]}?`;
  const overwritePrompt = english.match(
    /^Do you want to overwrite the current editor content with the contents of (.+) on the server\? This cannot be undone\.$/,
  );
  if (overwritePrompt) {
    return `Vuoi sostituire il contenuto attuale dell'editor con quello di ${overwritePrompt[1]} sul server? L'operazione non può essere annullata.`;
  }
  const invalidTheme = english.match(/^Invalid theme\. Errors: (.+)\.$/);
  if (invalidTheme) return `Tema non valido. Errori: ${invalidTheme[1]}.`;
  return english;
}

export function useScriptEditorTextTranslation(): (english: string) => string {
  const [language, updateLanguage] = useState(Settings.Language);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), [updateLanguage]);
  return useCallback((english: string) => translateScriptEditorText(english, language), [language]);
}
