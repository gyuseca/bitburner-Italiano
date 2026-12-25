import React, { useEffect, useState } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import { LanguageChanged, setLanguage } from "./Localization";
import { Settings, type Language } from "../Settings/Settings";
import { EventEmitter } from "../utils/EventEmitter";

let localizationDebugEnabled = false;

export const LocalizationDebugEnabledEvents = new EventEmitter<[boolean]>();

export function isLocalizationDebugEnabled(): boolean {
  return localizationDebugEnabled;
}

export function setLocalizationDebugEnabled(enabled: boolean): void {
  localizationDebugEnabled = enabled;
  LocalizationDebugEnabledEvents.emit(enabled);
}

export function getLocalizationDebugShortcut(
  event: Pick<KeyboardEvent, "code" | "ctrlKey" | "altKey" | "metaKey">,
): Language | null {
  if (!event.ctrlKey || !event.altKey || event.metaKey) return null;
  if (event.code === "KeyE") return "en";
  if (event.code === "KeyI") return "it";
  return null;
}

export function LocalizationDebug(): React.ReactElement | null {
  const [enabled, setEnabled] = useState(isLocalizationDebugEnabled);
  const [language, updateLanguage] = useState<Language>(Settings.Language);

  useEffect(() => LocalizationDebugEnabledEvents.subscribe(setEnabled), []);
  useEffect(() => LanguageChanged.subscribe(updateLanguage), []);

  useEffect(() => {
    if (!enabled || process.env.NODE_ENV !== "development") return;

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.repeat) return;
      const language = getLocalizationDebugShortcut(event);
      if (language === null) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select, [contenteditable='true']"))
      ) {
        return;
      }

      event.preventDefault();
      setLanguage(language);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [enabled]);

  if (!enabled || process.env.NODE_ENV !== "development") return null;

  return (
    <Paper
      role="region"
      aria-label="Temporary localization debug controls"
      sx={{
        position: "fixed",
        right: 12,
        bottom: 12,
        zIndex: 1200,
        p: 1.5,
        border: "3px solid #d32f2f",
        backgroundColor: "#fff3cd",
        color: "#222",
        boxShadow: "0 2px 12px rgba(0, 0, 0, 0.6)",
      }}
    >
      <Typography fontWeight="bold" color="error">
        TEMPORARY LOCALIZATION DEBUG
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        Current language: {language.toUpperCase()} — Ctrl+Alt+E / Ctrl+Alt+I
      </Typography>
      <Box display="flex" gap={1}>
        <Button size="small" variant={language === "en" ? "contained" : "outlined"} onClick={() => setLanguage("en")}>
          English (Ctrl+Alt+E)
        </Button>
        <Button size="small" variant={language === "it" ? "contained" : "outlined"} onClick={() => setLanguage("it")}>
          Italiano (Ctrl+Alt+I)
        </Button>
      </Box>
    </Paper>
  );
}
