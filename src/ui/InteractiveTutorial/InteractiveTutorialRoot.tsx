import React, { useEffect, useState } from "react";

import { Paper, Typography, Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { ITutorialEvents } from "./ITutorialEvents";
import { CopyableText } from "../React/CopyableText";

import ListItem from "@mui/material/ListItem";
import EqualizerIcon from "@mui/icons-material/Equalizer";
import LastPageIcon from "@mui/icons-material/LastPage";
import HelpIcon from "@mui/icons-material/Help";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import StorageIcon from "@mui/icons-material/Storage";
import LocationCityIcon from "@mui/icons-material/LocationCity";

import {
  iTutorialPrevStep,
  iTutorialNextStep,
  ITutorial,
  iTutorialSteps,
  iTutorialEnd,
} from "../../InteractiveTutorial";
import { useRerender } from "../React/hooks";
import { DocumentationLink } from "../React/DocumentationLink";
import { defaultNsApiPage } from "../React/Documentation";
import { Settings, type Language } from "../../Settings/Settings";
import { setLanguage, useTranslation } from "../../Localization/Localization";

interface IContent {
  content: React.ReactElement;
  canNext: boolean;
}

function TerminalText({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <Typography sx={{ borderBottom: (theme) => `1px solid ${theme.palette.primary.main}` }}>{children}</Typography>
  );
}

export function InteractiveTutorialRoot(): React.ReactElement {
  const rerender = useRerender();
  const t = useTranslation();
  const [selectingLanguage, setSelectingLanguage] = useState(!Settings.LanguageSelectionComplete);

  const tutorialScriptName = `n00dles.js`;

  function chooseLanguage(language: Language): void {
    setLanguage(language);
    Settings.LanguageSelectionComplete = true;
    setSelectingLanguage(false);
  }

  const contents: Record<string, IContent | undefined> = {
    [iTutorialSteps.Start as number]: {
      content: (
        <Typography>
          {t("tutorial.start.welcome")}
          <br />
          {t("tutorial.start.setting")}
          <br />
          <br />
          {t("tutorial.start.basics")}
          <br />
          <br />
          {t("tutorial.start.replay")}
          <br />
          <br />
          {t("tutorial.start.collapse")}
        </Typography>
      ),
      canNext: true,
    },
    [iTutorialSteps.GoToCharacterStatsPage as number]: {
      content: (
        <>
          <Typography>{t("tutorial.stats.go")}</Typography>
          <ListItem>
            <EqualizerIcon color={"error"} />
            <Typography color={"error"}>Stats</Typography>
          </ListItem>
          <Typography>{t("tutorial.stats.menu")}</Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.CharacterStatsDescription as number]: {
      content: (
        <>
          <ListItem>
            <EqualizerIcon color={"primary"} />
            <Typography color={"primary"}>Stats</Typography>
          </ListItem>
          <Typography>{t("tutorial.stats.description")}</Typography>
        </>
      ),
      canNext: true,
    },
    [iTutorialSteps.CharacterGoToTerminalPage as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.go")}</Typography>
          <ListItem>
            <LastPageIcon color={"error"} />
            <Typography color={"error"}>Terminal</Typography>
          </ListItem>
          <Typography>{t("tutorial.terminal.menu")}</Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalIntro as number]: {
      content: (
        <>
          <ListItem>
            <LastPageIcon color={"primary"} />
            <Typography color={"primary"}>Terminal</Typography>
          </ListItem>
          <Typography>{t("tutorial.terminal.description")}</Typography>
        </>
      ),
      canNext: true,
    },
    [iTutorialSteps.TerminalHelp as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.help.prompt")}</Typography>
          <TerminalText>{"[home /]> help"}</TerminalText>
          <Typography>{t("tutorial.terminal.help.enter")}</Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalLs as number]: {
      content: (
        <>
          <TerminalText>{"[home /]> help"}</TerminalText>
          <Typography>{t("tutorial.terminal.ls.description")}</Typography>

          <TerminalText>{"[home /]> ls"}</TerminalText>
          <Typography>{t("tutorial.terminal.ls.shortFor")}</Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalScan as number]: {
      content: (
        <>
          <TerminalText>{"[home /]> ls"}</TerminalText>
          <Typography>{t("tutorial.terminal.scan.description")}</Typography>
          <TerminalText>{"[home /]> scan"}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalScanAnalyze as number]: {
      content: (
        <>
          <TerminalText>{"[home /]> scan"}</TerminalText>
          <Typography>
            {t("tutorial.terminal.scanAnalyze.description")}
            <br />
            <br />
            {t("tutorial.terminal.scanAnalyze.choose")}
          </Typography>

          <TerminalText>{"[home /]> scan-analyze"}</TerminalText>
          <Typography>{t("tutorial.terminal.scanAnalyze.prompt")}</Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalScanAnalyze2 as number]: {
      content: (
        <>
          <TerminalText>{"[home /]> scan-analyze"}</TerminalText>
          <Typography>{t("tutorial.terminal.scanAnalyze2.description")}</Typography>

          <TerminalText>{"[home /]> scan-analyze 2"}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalConnect as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.connect.description")}</Typography>
          <TerminalText>{"[home /]> connect hostname"}</TerminalText>

          <Typography>{t("tutorial.terminal.connect.results")}</Typography>
          <TerminalText>{"[home /]> scan-analyze 2"}</TerminalText>

          <Typography>{t("tutorial.terminal.connect.n00dles")}</Typography>

          <TerminalText>{"[home /]> connect n00dles"}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalAnalyze as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.terminal.analyze.connected")}
            <br />
            <br />
            {t("tutorial.terminal.analyze.money")}
            <br />
            <br />
            {t("tutorial.terminal.analyze.diagnostics")}
          </Typography>
          <TerminalText>{"[n00dles /]> analyze"}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalNuke as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.nuke.when")}</Typography>
          <TerminalText>{"[n00dles /]> analyze"}</TerminalText>

          <Typography>
            {t("tutorial.terminal.nuke.done")}
            <br />
            <br />
            {t("tutorial.terminal.nuke.root")}
          </Typography>
          <TerminalText>{"[n00dles /]> analyze"}</TerminalText>

          <Typography>{t("tutorial.terminal.nuke.ports")}</Typography>
          <TerminalText>{"[n00dles /]> run NUKE.exe"}</TerminalText>

          <Typography></Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalManualHack as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.manualHack.root")}</Typography>
          <TerminalText>{"[n00dles /]> hack"}</TerminalText>

          <Typography>{t("tutorial.terminal.manualHack.try")}</Typography>
        </>
      ),
      canNext: true,
    },
    [iTutorialSteps.TerminalHackWeakenGrowMechanics as number]: {
      content: (
        <Typography component="div">
          {t("tutorial.terminal.mechanics.attempt")}
          <br />
          <br />
          {t("tutorial.terminal.mechanics.success")}
          <br />
          <br />
          {t("tutorial.terminal.mechanics.deplete")}
          <TerminalText>{"[n00dles /]> grow"}</TerminalText>
          {t("tutorial.terminal.mechanics.grow")}
          <TerminalText>{"[n00dles /]> weaken"}</TerminalText>
          {t("tutorial.terminal.mechanics.weaken")}
        </Typography>
      ),
      canNext: true,
    },
    [iTutorialSteps.TerminalHome as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.home.fromServer")}</Typography>
          <TerminalText>{"[n00dles /]> home"}</TerminalText>

          <Typography>{t("tutorial.terminal.home.back")}</Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalNano as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.terminal.nano.intro")}
            <br />
            <br />
            {t("tutorial.terminal.nano.create")}
          </Typography>
          <TerminalText>{"[home /]> nano"}</TerminalText>

          <Typography>{t("tutorial.terminal.nano.extensions")}</Typography>
          <TerminalText>{`[home /]> nano ${tutorialScriptName}`}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.ScriptEditorEditAndSave as number]: {
      content: (
        <>
          <Typography>{t("tutorial.scriptEditor.intro")}</Typography>
          <br />
          <Typography component="div" sx={{ whiteSpace: "pre", backgroundColor: "background.paper" }}>
            {
              <CopyableText
                value={`/** @param {NS} ns */
export async function main(ns) {
  while (true) {
    await ns.hack("n00dles");
  }
}`}
              />
            }
          </Typography>
          <br />
          <Typography>
            {t("tutorial.scriptEditor.explain")}
            <br />
            <br />
            {t("tutorial.scriptEditor.search")}
            <br />
            <br />
            {t("tutorial.scriptEditor.api")}{" "}
            <DocumentationLink page={defaultNsApiPage}>{t("tutorial.link.nsApi")}</DocumentationLink>,{" "}
            {t("tutorial.scriptEditor.apiLink")}
            <br />
            <br />
            {t("tutorial.scriptEditor.save")}
          </Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalFree as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.terminal.free.intro")}
            <br />
            <br />
            {t("tutorial.terminal.free.prompt")}
          </Typography>
          <TerminalText>{"[home /]> free"}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalRun as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.run.intro")}</Typography>
          <TerminalText>{`[home /]> run ${tutorialScriptName}`}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalGoToActiveScriptsPage as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.terminal.active.running")}
            <br />
            <br />
            {t("tutorial.terminal.active.earn")}
            <br />
            <br />
            {t("tutorial.terminal.active.stats")}
          </Typography>
          <ListItem>
            <StorageIcon color={"error"} />
            <Typography color={"error"}>Active Scripts</Typography>
          </ListItem>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.ActiveScriptsDescription as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.activeScripts.info")}
            <br />
            <br />
            {t("tutorial.activeScripts.home")}
            <br />
            <br />
            {t("tutorial.activeScripts.script")}
            <br />
            <br />
            {t("tutorial.activeScripts.terminal")}
          </Typography>
          <ListItem>
            <LastPageIcon color={"error"} />
            <Typography color={"error"}>Terminal</Typography>
          </ListItem>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalTail as number]: {
      content: (
        <>
          <Typography>{t("tutorial.terminal.tail.intro")}</Typography>
          <TerminalText>{`[home /]> tail ${tutorialScriptName}`}</TerminalText>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.TerminalTailOutcome as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.terminal.tail.outcome")}
            <br />
            <br />
            {t("tutorial.terminal.tail.docs")}
          </Typography>
          <ListItem>
            <HelpIcon color={"primary"} />
            <Typography color={"primary"}>Documentation</Typography>
          </ListItem>
          <Typography>
            {t("tutorial.terminal.tail.docsMenu")}
            <br />
            <br />
            {t("tutorial.terminal.tail.continue")}
          </Typography>
        </>
      ),
      canNext: true,
    },
    [iTutorialSteps.GoToHacknetNodesPage as number]: {
      content: (
        <>
          <Typography>{t("tutorial.hacknet.earn")}</Typography>
          <ListItem>
            <AccountTreeIcon color={"error"} />
            <Typography color={"error"}>Hacknet</Typography>
          </ListItem>
          <Typography>{t("tutorial.hacknet.menu")}</Typography>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.HacknetNodesIntroduction as number]: {
      content: <Typography>{t("tutorial.hacknet.purchase")}</Typography>,
      canNext: true,
    },
    [iTutorialSteps.HacknetNodesGoToWorldPage as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.hacknet.purchased")}
            <br />
            <br />
            {t("tutorial.hacknet.world")}
          </Typography>
          <ListItem>
            <LocationCityIcon color={"error"} />
            <Typography color={"error"}>City</Typography>
          </ListItem>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.WorldDescription as number]: {
      content: (
        <>
          <Typography>
            {t("tutorial.world.description")}
            <br />
            <br />
            {t("tutorial.world.last")}
          </Typography>
          <ListItem>
            <HelpIcon color={"error"} />
            <Typography color={"error"}>Documentation</Typography>
          </ListItem>
        </>
      ),
      canNext: false,
    },
    [iTutorialSteps.DocumentationInfo as number]: {
      content: (
        <Typography component="div">
          {t("tutorial.documentation.intro")}
          <br />
          <br />
          {t("tutorial.documentation.links")}
          <br />
          <br />
          {t("tutorial.documentation.suggest")}
          <ul>
            <li>
              <DocumentationLink page="help/getting_started.md">{t("tutorial.link.beginner")}</DocumentationLink>:{" "}
              {t("tutorial.documentation.beginner")}
            </li>
            <li>
              <DocumentationLink page={defaultNsApiPage}>{t("tutorial.link.nsApi")}</DocumentationLink>:{" "}
              {t("tutorial.documentation.api")}
            </li>
            <li>
              <DocumentationLink page="help/faq.md">FAQ</DocumentationLink>: {t("tutorial.documentation.faq")}
            </li>
          </ul>
          <Typography fontWeight="fontWeightBold">{t("tutorial.documentation.best")}</Typography>
          <br />
          <Typography sx={{ color: "warning.main" }}>{t("tutorial.documentation.outdated")}</Typography>
          <br />
          {t("tutorial.documentation.end")}
        </Typography>
      ),
      canNext: true,
    },
    [iTutorialSteps.End as number]: {
      content: <Typography></Typography>,
      canNext: true,
    },
  };

  useEffect(() => {
    return ITutorialEvents.subscribe(rerender);
  }, [rerender]);

  if (selectingLanguage) {
    return (
      <Dialog open disableEscapeKeyDown aria-labelledby="tutorial-language-selection-title">
        <DialogTitle id="tutorial-language-selection-title">Choose your language / Scegli la lingua</DialogTitle>
        <DialogContent>
          <Typography>
            Choose English or Italian. You can change this later in Options → Interface.
            <br />
            Scegli inglese o italiano. Potrai cambiarla in seguito da Options → Interface.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => chooseLanguage("en")}>English</Button>
          <Button onClick={() => chooseLanguage("it")}>Italiano</Button>
        </DialogActions>
      </Dialog>
    );
  }

  const step = ITutorial.currStep;
  const content = contents[step];
  if (content === undefined) {
    throw new Error(`Invalid step in the tutorial: ${step}`);
  }
  return (
    <Paper square sx={{ maxWidth: "70vw", p: 2 }}>
      {content.content}
      <br />
      {step !== iTutorialSteps.DocumentationInfo && (
        <>
          {step !== iTutorialSteps.Start && (
            <Button onClick={iTutorialPrevStep} aria-label={t("tutorial.previous")} style={{ marginRight: "1em" }}>
              {t("tutorial.previous")}
            </Button>
          )}
          {(content.canNext || ITutorial.stepIsDone[step]) && (
            <Button onClick={iTutorialNextStep} aria-label={t("tutorial.next")}>
              {t("tutorial.next")}
            </Button>
          )}
        </>
      )}
      <br />
      <br />
      <Button onClick={iTutorialEnd}>
        {step !== iTutorialSteps.DocumentationInfo ? t("tutorial.exit") : t("tutorial.finish")}
      </Button>
    </Paper>
  );
}
