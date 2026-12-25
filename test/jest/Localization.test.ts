import React from "react";
import { Settings } from "../../src/Settings/Settings";
import { LanguageChanged, setLanguage, translate } from "../../src/Localization/Localization";
import {
  translateAugmentationInfo,
  translateAugmentationInstallDialog,
  translateAugmentationStats,
  translateAugmentationUI,
} from "../../src/Localization/AugmentationTranslations";
import { translateBitNodeNode, translateBitNodeText } from "../../src/Localization/BitNodeTranslations";
import { translateCharacterText } from "../../src/Localization/CharacterTranslations";
import { translateMessage, translateMessagePopup } from "../../src/Localization/MessageTranslations";
import {
  translateFactionInfoText,
  translateFactionInvitation,
  translateFactionRequirement,
  translateFactionText,
} from "../../src/Localization/FactionTranslations";
import { Message } from "../../src/Message/Message";
import {
  getLocalizationDebugShortcut,
  isLocalizationDebugEnabled,
  LocalizationDebugEnabledEvents,
  setLocalizationDebugEnabled,
} from "../../src/Localization/LocalizationDebug";
import { AugmentationName, FactionName, MessageFilename } from "@enums";
import { Augmentations } from "../../src/Augmentation/Augmentations";
import { BitNodes, initBitNodes } from "../../src/BitNode/BitNode";
import { getCommandHelpText, getTerminalHelpText, HelpTexts } from "../../src/Terminal/HelpText";
import {
  translateBladeburnerDescription,
  translateBladeburnerText,
} from "../../src/Localization/BladeburnerTranslations";
import { GeneralActions } from "../../src/Bladeburner/data/GeneralActions";
import { createContracts } from "../../src/Bladeburner/data/Contracts";
import { createOperations } from "../../src/Bladeburner/data/Operations";
import { createBlackOperations } from "../../src/Bladeburner/data/BlackOperations";
import { Skills } from "../../src/Bladeburner/data/Skills";
import { translateActiveScriptsText } from "../../src/Localization/ActiveScriptsTranslations";
import { translateScriptEditorText } from "../../src/Localization/ScriptEditorTranslations";
import { translateDarknetMenuText } from "../../src/Localization/DarknetTranslations";
import { translateMenuText } from "../../src/Localization/MenuTranslations";
import { translateGoText } from "../../src/Localization/GoTranslations";
import { translateSleeveText } from "../../src/Localization/SleeveTranslations";

describe("text localization", () => {
  afterEach(() => {
    setLanguage("en");
    setLocalizationDebugEnabled(false);
  });

  test("selects the English and Italian catalogs", () => {
    expect(translate("settings.language", "en")).toBe("Language");
    expect(translate("settings.language", "it")).toBe("Lingua");
    expect(translate("terminal.help.error.usage", "it")).toBe("Uso non corretto del comando help. Sintassi: help");
    expect(translate("terminal.help.error.missing", "it")).toBe("Nessuna voce di aiuto corrisponde a '{command}'");
    expect(translate("tutorial.start.welcome", "it")).toBe(
      "Benvenuto in Bitburner, un GDR incrementale a tema cyberpunk!",
    );
  });

  test("falls back to English when an Italian entry is missing", () => {
    expect(translate("settings.languageFallback", "it")).toBe(
      "Text without an Italian translation is shown in English.",
    );
  });

  test("persists the selected language in settings and notifies subscribers", () => {
    const listener = jest.fn();
    const unsubscribe = LanguageChanged.subscribe(listener);

    setLanguage("it");

    expect(Settings.Language).toBe("it");
    expect(listener).toHaveBeenCalledWith("it");
    unsubscribe();
  });

  test("localizes mkdir help while preserving command examples", () => {
    setLanguage("it");

    expect(HelpTexts.mkdir[0]).toContain("Bitburner usa un file system");
    expect(HelpTexts.mkdir[0]).toContain("`mv bar.txt /foo/bar.txt` sposta `bar.txt` in `/foo/bar.txt`.");
    expect(HelpTexts.mkdir[0]).toContain("Il comando mkdir esiste solo");

    setLanguage("en");
    expect(HelpTexts.mkdir[0]).toContain("Unlike with real-world CLI commands");
  });

  test("localizes the Terminal help overview without translating command syntax", () => {
    setLanguage("it");

    const italianHelp = getTerminalHelpText();
    expect(italianHelp[0]).toBe("Digita 'help name' per saperne di più sul comando ");
    expect(italianHelp.find((line) => line.startsWith("    grep"))).toBe(
      "    grep [opts]... pattern [file]... Cerca PATTERN (stringa o espressione regolare) in ogni FILE e stampa i risultati nel Terminale",
    );
    expect(italianHelp.find((line) => line.startsWith("    run"))).toBe(
      "    run [script] [-t n] [--tail]     Esegue un programma, uno script o un contratto di codice",
    );

    setLanguage("en");
    const englishHelp = getTerminalHelpText();
    expect(englishHelp[0]).toBe("Type 'help name' to learn more about the command ");
    expect(englishHelp.find((line) => line.startsWith("    grep"))).toContain(
      "Search for PATTERN (string/regular expression) in each FILE",
    );
  });

  test("translates detailed help prose in batches while preserving usage and examples", () => {
    setLanguage("it");

    const aliasHelp = getCommandHelpText("alias") ?? [];
    expect(aliasHelp.map((line) => line.trim())).toContain('Uso: alias [-g] [name="value"]');
    expect(aliasHelp.map((line) => line.trim())).toContain(
      "Crea o visualizza alias. Un alias consente di sostituire una parola con un'altra stringa.",
    );
    expect(aliasHelp).toContain('    alias nuke="run NUKE.exe"');
    expect(aliasHelp).toContain('    alias -g worm="HTTPWorm.exe"');
    expect(aliasHelp.map((line) => line.trim())).toContain(
      "di un alias definisce la parola da sostituire, mentre il VALUE definisce la stringa sostitutiva. Ad esempio,",
    );

    const connectHelp = getCommandHelpText("connect") ?? [];
    expect(connectHelp).toContain(
      "Si connette a un server remoto. Devi specificare il nome host del server come argomento ",
    );
    expect(connectHelp).toContain("Uso: connect [hostname]");

    const grepHelp = (getCommandHelpText("grep") ?? []).map((line) => line.trim());
    expect(grepHelp).toContain("OPZIONI:");
    expect(grepHelp).toContain("--help                   mostra questo messaggio d'uso e termina");
    expect(grepHelp).toContain(
      "-* --search-all          cerca PATTERN in ogni FILE del server. Ignora gli eventuali argomenti FILE specificati",
    );

    const runHelp = (getCommandHelpText("run") ?? []).map((line) => line.trim());
    expect(runHelp).toContain("Esegue un programma, uno script o un contratto di programmazione.");
    expect(runHelp).toContain("- 'run a.js -t 5': esegue a.js con 5 thread. 'ns.args' è un array vuoto.");

    const downloadHelp = (getCommandHelpText("download") ?? []).map((line) => line.trim());
    expect(downloadHelp).toContain("Scarica tutti gli script e i file di testo: download *");
    expect(downloadHelp).toContain("Scarica tutti gli script JS: download *.js");
    expect(downloadHelp).toContain("Scarica tutti i file di testo: download *.txt");

    setLanguage("en");
    expect(getCommandHelpText("alias") ?? []).toContain(
      "Create or display aliases. An alias enables a replacement of a word with another string. ",
    );
  });

  test("translates the remaining detailed Terminal help topics", () => {
    setLanguage("it");
    const translatedFirstLines: Record<string, string> = {
      expr: "Valuta una semplice espressione matematica. Supporta gli operatori JavaScript:",
      free: "Mostra l'utilizzo della memoria sulla macchina corrente e la quantità di RAM disponibile sul server, oltre a",
      grep: "Cerca PATTERN in ogni FILE e stampa i risultati nel Terminale.",
      grow: "Simula transazioni sul server corrente, aumentando il denaro disponibile tramite hacking. Richiede l'accesso root.",
      hack: "Per ulteriori informazioni, consulta Documentation > Resources > NS API Documentation > Hack.",
      help: "Visualizza l'help del Terminale. Senza argomenti, 'help' mostra l'elenco di tutti i comandi validi del Terminale e una breve",
      history:
        "Senza argomenti, visualizza la cronologia dei comandi del Terminale. Per cancellarla, passa l'argomento '-c'.",
      home: "Si connette al computer di casa, indipendentemente dal server a cui sei attualmente connesso.",
      hostname: "Visualizza il nome host del server corrente.",
      ipaddr: "Visualizza l'indirizzo IP del server corrente.",
      kill: "Termina lo script specificato tramite nome e argomenti oppure tramite PID.",
      killall: "Termina tutti gli script sul server corrente.",
      ls: "Senza argomenti, il comando ls visualizza nel Terminale tutti i file e le directory presenti nella directory corrente del server.",
      lscpu: "Visualizza il numero di core CPU del server corrente.",
      mem: "Visualizza la quantità di RAM necessaria per eseguire lo script specificato con un solo thread. Il comando può anche mostrare",
      mv: "Sposta il file di origine nella destinazione specificata. Puoi usare il comando anche per rinominare i file.",
      nano: "Apre i file specificati nell'editor di script. È possibile modificare solo script (.js, .jsx, .ts, .tsx)",
      ps: "Visualizza informazioni sugli script attualmente in esecuzione sul server.",
      rm: "Rimuove il/i FILE specificato/i.",
      run: "Esegue un programma, uno script o un contratto di programmazione.",
      scan: "Elenca tutte le connessioni di rete immediatamente disponibili e mostra i server a cui puoi connetterti",
      "scan-analyze":
        "Mostra informazioni dettagliate su tutti i server raggiungibili nella rete entro [depth] nodi. Eseguendo",
      scp: "Copia i file specificati dal server corrente al server di destinazione.",
      sudov: "Indica se disponi dell'accesso root alla macchina corrente.",
      tail: "Visualizza i log dinamici dello script indicato tramite nome e argomenti. Ogni argomento deve essere separato",
      top: "Visualizza tutti gli script in esecuzione sul server corrente, il numero di thread e la quantità totale",
      unalias: "Elimina l'alias specificato. Le virgolette doppie sono obbligatorie.",
      vim: "Apre i file specificati nell'editor di script. È possibile modificare solo script (.js, .jsx, .ts, .tsx)",
      weaken:
        "Riduce il livello di sicurezza del server corrente, diminuendo il tempo necessario per tutte le operazioni.",
      wget: "Recupera dati da un URL e li scarica in un file sul server corrente. I dati possono essere salvati solo",
    };

    for (const [command, expectedLine] of Object.entries(translatedFirstLines)) {
      expect((getCommandHelpText(command) ?? []).map((line) => line.trim())).toContain(expectedLine);
    }
  });

  test("translates augmentation descriptions and generated effects without changing identifiers", () => {
    setLanguage("it");
    const info = translateAugmentationInfo(
      AugmentationName.ADRPheromone1,
      "The ADR-V1 pheromone is emitted by the body.",
    );
    expect(info).toContain("ADR-V1");
    expect(info).toContain("feromone");
    expect(translateAugmentationInfo(AugmentationName.NeuroFluxGovernor, "English fallback")).toContain("Nanobot");
    expect(
      translateAugmentationInfo(
        AugmentationName.UnstableCircadianModulator,
        "An experimental nanobot injection. Its unstable nature leads to unpredictable results based on your circadian rhythm.",
      ),
    ).toContain("ritmo circadiano");
    expect(
      translateAugmentationStats(AugmentationName.Targeting1, "Effects:\n+10.0% faster hack(), grow(), and weaken()"),
    ).toBe("Effetti:\n+10.0% hack(), grow() e weaken() più veloci");
    expect(
      translateAugmentationStats(
        AugmentationName.TheThread,
        "Improves all stats by 1%. This bonus is increased by an additive 1% for each spool of thread installed.",
      ),
    ).toContain("rocchetto di filo");
    expect(translateAugmentationUI("Grafting Laboratory")).toBe("Laboratorio di grafting");
    expect(translateAugmentationUI("Purchased Augmentations")).toBe("Augmentation acquistate");
    expect(translateAugmentationUI("Install Augmentations")).toBe("Installa le Augmentation");
    expect(translateCharacterText("Hacking Speed")).toBe("Velocità di hacking");
    setLanguage("en");
    expect(translateAugmentationInfo(AugmentationName.ADRPheromone1, "English description")).toBe(
      "English description",
    );
  });

  test("has Italian prose translations for every string augmentation description", () => {
    setLanguage("it");
    const untranslated = Object.values(Augmentations).flatMap((augmentation) =>
      typeof augmentation.info === "string" &&
      translateAugmentationInfo(augmentation.name, augmentation.info) === augmentation.info
        ? [augmentation.name]
        : [],
    );
    expect(untranslated).toEqual([]);

    const untranslatedStats = Object.values(Augmentations).flatMap((augmentation) =>
      augmentation.stats.length > 0 &&
      translateAugmentationStats(augmentation.name, augmentation.stats) === augmentation.stats
        ? [augmentation.name]
        : [],
    );
    expect(untranslatedStats).toEqual([]);
  });

  test("localizes narrative messages while preserving faction names, filenames and encrypted text", () => {
    setLanguage("it");
    const jumper = translateMessage(MessageFilename.Jumper3, "English source");
    expect(jumper).toContain("Devi imparare a camminare prima di poter correre.");
    expect(jumper).toContain(FactionName.TheBlackHand);
    expect(jumper).toContain("I.I.I.I");
    expect(jumper).toContain("-jump3R");
    expect(new Message(MessageFilename.Jumper3, "English source").msg).toContain(FactionName.TheBlackHand);
    expect(translateMessage(MessageFilename.TruthGazer, "encrypted message")).toBe("encrypted message");
    expect(translateMessagePopup("Message received from unknown sender:")).toBe(
      "Messaggio ricevuto da un mittente sconosciuto:",
    );
    expect(translateMessagePopup("This message was saved as")).toBe("Questo messaggio è stato salvato come");
    expect(translateMessagePopup("onto your home computer.")).toBe("sul computer di casa.");
    expect(translateMessage(MessageFilename.Jumper4, "English source")).toContain(FactionName.BitRunners);

    for (const filename of [
      MessageFilename.Jumper0,
      MessageFilename.Jumper1,
      MessageFilename.Jumper2,
      MessageFilename.Jumper3,
      MessageFilename.Jumper4,
      MessageFilename.CyberSecTest,
      MessageFilename.NiteSecTest,
      MessageFilename.BitRunnersTest,
    ]) {
      expect(translateMessage(filename, "English source")).not.toBe("English source");
    }
  });

  test("localizes faction invitations without translating faction names", () => {
    setLanguage("it");

    expect(translateFactionInvitation("You received a faction invitation.")).toBe(
      "Hai ricevuto un invito da una fazione.",
    );
    expect(translateFactionInvitation("Would you like to join")).toBe("Vuoi unirti a");
    expect(
      translateFactionInvitation(
        "Joining this faction will prevent you from joining its enemies until you next install augmentations.",
      ),
    ).toContain("fazioni nemiche");
    expect(translateFactionInvitation("is enemies with:")).toBe("è in conflitto con:");
    expect(translateFactionInvitation("Join")).toBe("Unisciti");
    expect(translateFactionInvitation("Decide later")).toBe("Decidi più tardi");

    setLanguage("en");
    expect(translateFactionInvitation("Join")).toBe("Join");
  });

  test("localizes faction details, page menus, and join requirements while preserving identifiers", () => {
    setLanguage("it");

    expect(translateFactionInfoText(FactionName.Illuminati, "description", "English description")).toContain(
      "L'umanità non cambia mai.",
    );
    expect(translateFactionInfoText(FactionName.TheCovenant, "rumor", "English rumor")).toContain(
      FactionName.TheCovenant,
    );
    expect(translateFactionInfoText(FactionName.Netburners, "description", "encoded text")).toBe("encoded text");
    expect(translateFactionText("Faction Invitations")).toBe("Inviti delle fazioni");
    expect(translateFactionRequirement("Backdoor access to avmnite-02h server")).toBe(
      "Accesso backdoor al server avmnite-02h",
    );
    expect(translateFactionRequirement("In BitNode 6 or have SourceFile 6")).toBe(
      "Nel BitNode 6 oppure possiedi il Source-File 6",
    );
    expect(translateFactionRequirement("500m reputation with ECorp")).toBe("500m di reputazione presso ECorp");
    expect(translateAugmentationUI("Faction Augmentations")).toBe("Augmentation della fazione");
    expect(translateAugmentationUI("Sort by Purchasable")).toBe("Ordina per acquistabilità");
    expect(
      translateFactionText(
        "You purchased NeuroFlux Governor. Its enhancements will not take effect until they are installed. To install your augmentations, go to the 'Augmentations' tab on the left-hand navigation menu. Purchasing additional augmentations will now be more expensive.",
      ),
    ).toContain("Hai acquistato NeuroFlux Governor.");
    expect(
      translateFactionText(`You must be a member of ${FactionName.TheCovenant} to purchase sleeves' memory upgrade.`),
    ).toContain(FactionName.TheCovenant);
    expect(translateFactionText("Upgrade Memory of Sleeve 2")).toBe("Potenzia la memoria dello Sleeve 2");
    expect(translateFactionText("Faction 'ECorp' does not have the 'NeuroFlux Governor' augmentation.")).toContain(
      "'NeuroFlux Governor'",
    );
  });

  test("has Italian description and rumor text for every faction with readable prose", () => {
    setLanguage("it");
    const descriptionFactions = [
      FactionName.Illuminati,
      FactionName.Daedalus,
      FactionName.TheCovenant,
      FactionName.ECorp,
      FactionName.MegaCorp,
      FactionName.BachmanAndAssociates,
      FactionName.BladeIndustries,
      FactionName.NWO,
      FactionName.ClarkeIncorporated,
      FactionName.OmniTekIncorporated,
      FactionName.FourSigma,
      FactionName.KuaiGongInternational,
      FactionName.FulcrumSecretTechnologies,
      FactionName.BitRunners,
      FactionName.TheBlackHand,
      FactionName.CyberSec,
      FactionName.Aevum,
      FactionName.Chongqing,
      FactionName.Ishima,
      FactionName.NewTokyo,
      FactionName.Sector12,
      FactionName.Volhaven,
      FactionName.SpeakersForTheDead,
      FactionName.TheDarkArmy,
      FactionName.TheSyndicate,
      FactionName.Silhouette,
      FactionName.Tetrads,
      FactionName.SlumSnakes,
      FactionName.TianDiHui,
      FactionName.Bladeburners,
      FactionName.ShadowsOfAnarchy,
    ];
    const rumorFactions = [...descriptionFactions, FactionName.NiteSec, FactionName.ChurchOfTheMachineGod];

    for (const faction of descriptionFactions) {
      expect(translateFactionInfoText(faction, "description", "English description")).not.toBe("English description");
    }
    for (const faction of rumorFactions) {
      expect(translateFactionInfoText(faction, "rumor", "English rumor")).not.toBe("English rumor");
    }
    expect(
      translateFactionText(
        "Many cultures predict an end to humanity in the near future, a final Armageddon that will end the world; but we disagree.",
      ),
    ).toContain("Molte culture prevedono");
  });

  test("preserves main menu names and translates Character stats labels", () => {
    expect(translateCharacterText("Character", "it")).toBe("Character");
    expect(translateCharacterText("Factions", "it")).toBe("Factions");
    expect(translateCharacterText("Stats", "it")).toBe("Statistiche");
    expect(translateCharacterText("Augmentations", "it")).toBe("Potenziamenti");
    expect(translateCharacterText("Hacknet Nodes", "it")).toBe("Nodi Hacknet");
    expect(translateCharacterText("IPvGO Max Rep Converted to Favor", "it")).toBe(
      "Reputazione massima convertita in favore IPvGO",
    );
    expect(translateCharacterText("Affects hack(), grow() and weaken()", "it")).toBe(
      "Influisce su hack(), grow() e weaken().",
    );
    expect(translateCharacterText("Sector-12", "it")).toBe("Sector-12");
    expect(translateCharacterText("Character", "en")).toBe("Character");
  });

  test("translates the BitNode ending while preserving technical text", () => {
    expect(translateBitNodeText("Welcome to the Bitverse...", "it")).toBe("Benvenuto nel Bitverse...");
    expect(
      translateBitNodeText(
        "By hacking the daemon that generated your reality, you've just destroyed one simulation, called a BitNode...",
        "it",
      ),
    ).toContain("daemon");
    expect(translateBitNodeText("counter dq 0x0", "it")).toBe("counter dq 0x0");
    expect(translateBitNodeText("Welcome to the Bitverse...", "en")).toBe("Welcome to the Bitverse...");
  });

  test("translates every BitNode description and Source-File text while preserving technical names", () => {
    initBitNodes();
    const textNodes = (node: React.ReactNode): string[] => {
      if (typeof node === "string") return [node];
      if (Array.isArray(node)) return node.flatMap(textNodes);
      if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textNodes(node.props.children);
      return [];
    };
    const untranslatedAllowlist = new Set([
      "Slum Snakes",
      "Tetrads",
      "The Syndicate",
      "The Dark Army",
      "Speakers for the Dead",
      "NiteSec",
      "The Black Hand",
      "getBitNodeMultipliers()",
      "Formulas.exe",
      "Stats",
      "OmniTek Incorporated",
      "The Blade's Simulacrum",
      "Fulcrum Secret Technologies",
      "Church of the Machine God",
      "Chongqing",
      "DarkscapeNavigator.exe",
      ",",
      ", ",
      ", and",
    ]);
    const untranslated = Object.values(BitNodes).flatMap((bitNode) =>
      [...textNodes(bitNode.info), bitNode.tagline].filter(
        (text) => text.trim() !== "" && translateBitNodeText(text, "it") === text && !untranslatedAllowlist.has(text),
      ),
    );
    expect(untranslated).toEqual([]);

    const translatedFirstNode = textNodes(translateBitNodeNode(BitNodes.BitNode1.info, "it")).join("");
    expect(translatedFirstNode).toContain("Questo è il primo BitNode");
    expect(translatedFirstNode).toContain("Source-File 1");
    expect(textNodes(translateBitNodeNode(BitNodes.BitNode2.info, "it")).join("")).toContain("The Red Pill");
  });

  test("translates the Augmentation installation dialog without altering augmentation names", () => {
    const augmentationList = "BitWire\nNeuroFlux Governor - 2\n";
    setLanguage("it");
    const italianDialog = translateAugmentationInstallDialog(augmentationList);
    expect(italianDialog).toContain("Ti addormenti lentamente");
    expect(italianDialog).toContain(augmentationList);
    expect(italianDialog).toContain("Ti risvegli a casa");
    expect(translateAugmentationUI("You have not purchased any Augmentations to install!")).toBe(
      "Non hai acquistato Augmentation da installare!",
    );

    setLanguage("en");
    const englishDialog = translateAugmentationInstallDialog(augmentationList);
    expect(englishDialog).toContain("You slowly drift to sleep");
    expect(englishDialog).toContain(augmentationList);
    expect(englishDialog).toContain("You wake up in your home");
  });

  test("maps the temporary debug shortcuts to their languages", () => {
    expect(getLocalizationDebugShortcut({ code: "KeyE", ctrlKey: true, altKey: true, metaKey: false })).toBe("en");
    expect(getLocalizationDebugShortcut({ code: "KeyI", ctrlKey: true, altKey: true, metaKey: false })).toBe("it");
    expect(getLocalizationDebugShortcut({ code: "KeyI", ctrlKey: true, altKey: false, metaKey: false })).toBeNull();
    expect(getLocalizationDebugShortcut({ code: "KeyI", ctrlKey: true, altKey: true, metaKey: true })).toBeNull();
  });

  test("keeps temporary localization controls disabled until explicitly enabled", () => {
    const changes: boolean[] = [];
    const unsubscribe = LocalizationDebugEnabledEvents.subscribe((enabled) => changes.push(enabled));

    try {
      expect(isLocalizationDebugEnabled()).toBe(false);
      setLocalizationDebugEnabled(true);
      expect(isLocalizationDebugEnabled()).toBe(true);
      setLocalizationDebugEnabled(false);

      expect(changes).toEqual([true, false]);
    } finally {
      setLocalizationDebugEnabled(false);
      unsubscribe();
    }
  });

  test("localizes the complete Bladeburner action catalog and preserves identifiers", () => {
    const actions = [
      ...Object.values(GeneralActions),
      ...Object.values(createContracts()),
      ...Object.values(createOperations()),
      ...Object.values(createBlackOperations()),
      ...Object.values(Skills),
    ];

    for (const action of actions) {
      expect(translateBladeburnerDescription(action.name, action.desc, "it")).not.toBe(action.desc);
      expect(translateBladeburnerDescription(action.name, action.desc, "en")).toBe(action.desc);
    }

    const blackOps = Object.values(createBlackOperations());
    const centurion = blackOps.find((op) => op.name === "Operation Centurion")?.desc ?? "";
    const vindictus = blackOps.find((op) => op.name === "Operation Vindictus")?.desc ?? "";
    expect(translateBladeburnerDescription("Operation Centurion", centurion, "it")).toContain("D)@#)($M)C0293c40");
    expect(translateBladeburnerDescription("Operation Vindictus", vindictus, "it")).toContain(
      "I bit sono ovunque intorno a noi.",
    );
    expect(translateBladeburnerDescription("Operation Vindictus", vindictus, "it")).toContain("D)@#)($M)C0293c40");
  });

  test("localizes Bladeburner tabs, stats, and console output only in Italian", () => {
    expect(translateBladeburnerText("General", "it")).toBe("Generale");
    expect(translateBladeburnerText("Skill Points:", "it")).toBe("Punti abilità:");
    expect(translateBladeburnerText("Bladeburner Console", "it")).toBe("Console Bladeburner");
    expect(translateBladeburnerText("Bladeburner Console", "en")).toBe("Bladeburner Console");
    expect(translateBladeburnerText("[2026-01-01 12:00:00] Logging enabled for Contracts", "it")).toBe(
      "[2026-01-01 12:00:00] Registrazione attivata per Contracts",
    );
    expect(
      translateBladeburnerText("[2026-01-01 12:00:00] Sleeve 1: Incited violence in the Synthoid communities.", "it"),
    ).toBe("[2026-01-01 12:00:00] Sleeve 1: Hai fomentato la violenza nelle comunità Synthoid.");
    expect(
      translateBladeburnerText(
        "Your Bladeburner action was cancelled because you started doing something else.\n\nYour automation was disabled as well. You will have to re-enable it through the Bladeburner console",
        "it",
      ),
    ).toContain("L'azione Bladeburner è stata annullata");
  });

  test("localizes the script editor while preserving script names, commands, and APIs", () => {
    expect(translateScriptEditorText("Options", "it")).toBe("Opzioni");
    expect(translateScriptEditorText("No open files", "it")).toBe("Nessun file aperto");
    expect(translateScriptEditorText("Use nano FILENAME in the terminal to open files", "it")).toBe(
      "Usa nano FILENAME nel Terminale per aprire i file",
    );
    expect(translateScriptEditorText("Cannot run n00dles.js. It is not a script.", "it")).toBe(
      "Impossibile eseguire n00dles.js: non è uno script.",
    );
    expect(
      translateScriptEditorText(
        "Do you want to overwrite the current editor content with the contents of n00dles.js on the server? This cannot be undone.",
        "it",
      ),
    ).toContain("n00dles.js");
    expect(translateScriptEditorText("NS API documentation", "en")).toBe("NS API documentation");
  });

  test("localizes Active Scripts and recent error controls while preserving dynamic values", () => {
    expect(translateActiveScriptsText("Active", "it")).toBe("Attivi");
    expect(translateActiveScriptsText("12-20 of 45", "it")).toBe("12-20 di 45");
    expect(translateActiveScriptsText("Displaying scripts 1-10 of 23", "it")).toBe("Script visualizzati 1-10 di 23");
    expect(translateActiveScriptsText("Recent Errors (3)", "it")).toBe("Errori recenti (3)");
    expect(translateActiveScriptsText("No recent script found with pid 123", "it")).toBe(
      "Nessuno script recente trovato con PID 123",
    );
    expect(translateActiveScriptsText("Kill All Scripts", "en")).toBe("Kill All Scripts");
  });

  test("localizes Darknet menus without changing network and server names", () => {
    expect(translateDarknetMenuText("Search for server", "it")).toBe("Cerca un server");
    expect(translateDarknetMenuText("Manual UI", "it")).toBe("Modalità manuale");
    expect(translateDarknetMenuText("Not connected to lab", "it")).toBe("Non connesso al lab");
    expect(translateDarknetMenuText("n00dles", "it")).toBe("n00dles");
    expect(translateDarknetMenuText("Search for server", "en")).toBe("Search for server");
  });

  test("localizes remaining submenu options while preserving identifiers and proper names", () => {
    expect(translateMenuText("Numeric Display", "it")).toBe("Visualizzazione numerica");
    expect(translateMenuText("Work for Faction", "it")).toBe("Lavora per una fazione");
    expect(translateMenuText("Market Order", "it")).toBe("Ordine a mercato");
    expect(translateMenuText('"n00dles.js" is invalid for a script name (maybe missing suffix?)', "it")).toBe(
      '"n00dles.js" non è un nome valido per uno script (forse manca l\'estensione?)',
    );
    expect(translateMenuText("n00dles", "it")).toBe("n00dles");
    expect(translateMenuText("ECorp", "it")).toBe("ECorp");
    expect(translateMenuText("hack()", "it")).toBe("hack()");
    expect(translateMenuText("Market Order", "en")).toBe("Market Order");
  });

  test("localizes IPvGO screens and guide while preserving dynamic values", () => {
    expect(translateGoText("IPvGO Subnet", "it")).toBe("Subnet IPvGO");
    expect(translateGoText("No AI", "it")).toBe("Nessuna IA");
    expect(translateGoText("How to Play", "it")).toBe("Come si gioca");
    expect(translateGoText("empty nodes", "it")).toBe("nodi vuoti");
    expect(translateGoText("Score: Black: 12 White: 8", "it")).toBe("Punteggio: Nero: 12 Bianco: 8");
    expect(translateGoText("Winner: SlumSnakes", "it")).toBe("Vincitore: SlumSnakes");
    expect(translateGoText("IPvGO Subnet", "en")).toBe("IPvGO Subnet");
  });

  test("localizes the offline progress summary while retaining its dynamic values", () => {
    expect(translateMenuText("Offline for", "it")).toBe("Sei rimasto offline per");
    expect(translateMenuText("You gained", "it")).toBe("Hai ottenuto");
    expect(translateMenuText("reputation divided amongst your factions", "it")).toBe(
      "di reputazione, suddivisa tra le tue fazioni",
    );
    expect(translateMenuText("Your scripts generated", "en")).toBe("Your scripts generated");
  });

  test("localizes the Sleeves page while preserving dynamic company and work values", () => {
    expect(translateSleeveText("More Stats", "it")).toBe("Altre statistiche");
    expect(translateSleeveText("What is Synchronization (Sync)?", "it")).toBe("Che cos'è la sincronizzazione (Sync)?");
    expect(translateSleeveText("This sleeve is currently working your job at NWO", "it")).toBe(
      "Questo Sleeve sta svolgendo il tuo lavoro presso NWO",
    );
    expect(translateSleeveText("This sleeve is currently working your job at NWO", "en")).toBe(
      "This sleeve is currently working your job at NWO",
    );
  });
});
