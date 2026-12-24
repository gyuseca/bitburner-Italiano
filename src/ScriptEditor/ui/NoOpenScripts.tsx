import React from "react";

import Typography from "@mui/material/Typography";

import { Settings } from "../../Settings/Settings";
import { useScriptEditorTextTranslation } from "../../Localization/ScriptEditorTranslations";

export function NoOpenScripts() {
  const t = useScriptEditorTextTranslation();
  const openFilesInstructions = t("Use nano FILENAME in the terminal to open files").split("nano FILENAME");
  return (
    <div
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <span style={{ color: Settings.theme.primary, fontSize: "20px", textAlign: "center" }}>
        <Typography variant="h4">{t("No open files")}</Typography>
        <Typography variant="h5">
          {openFilesInstructions[0]}
          <code>nano FILENAME</code>
          <br />
          {openFilesInstructions[1]}
        </Typography>
      </span>
    </div>
  );
}
