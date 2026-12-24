import React, { useState } from "react";
import { MenuItem, Select, TextField, Tooltip, Typography } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { Settings } from "../../Settings/Settings";
import type { Language } from "../../Settings/Settings";
import { OptionSwitch } from "../../ui/React/OptionSwitch";
import { GameOptionsPage } from "./GameOptionsPage";
import { formatTime } from "../../utils/helpers/formatTime";
import { isLanguage, setLanguage, useTranslation } from "../../Localization/Localization";
import { useMenuTextTranslation } from "../../Localization/MenuTranslations";

export const InterfacePage = (): React.ReactElement => {
  const [timestampFormat, setTimestampFormat] = useState(Settings.TimestampsFormat);
  const t = useTranslation();
  const menuText = useMenuTextTranslation();

  function handleTimestampFormatChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setTimestampFormat(event.target.value);
    Settings.TimestampsFormat = event.target.value;
  }

  function handleLanguageChange(event: SelectChangeEvent): void {
    if (!isLanguage(event.target.value)) {
      throw new Error(`Unsupported language: ${event.target.value}`);
    }
    setLanguage(event.target.value);
    Settings.LanguageSelectionComplete = true;
  }

  return (
    <GameOptionsPage title="Interface">
      <Select<Language>
        startAdornment={<Typography>{t("settings.language")}:&nbsp;</Typography>}
        value={Settings.Language}
        onChange={handleLanguageChange}
      >
        <MenuItem value="en">English</MenuItem>
        <MenuItem value="it">Italiano</MenuItem>
      </Select>
      <Typography variant="body2">{t("settings.languageFallback")}</Typography>
      <OptionSwitch
        checked={Settings.DisableASCIIArt}
        onChange={(newValue) => (Settings.DisableASCIIArt = newValue)}
        text={menuText("Disable ASCII art")}
        tooltip={menuText(
          "If this is set, ASCII art for UI elements will be disabled. This setting does not affect ASCII art in the description of factions.",
        )}
      />
      <OptionSwitch
        checked={Settings.DisableTextEffects}
        onChange={(newValue) => (Settings.DisableTextEffects = newValue)}
        text={menuText("Disable text effects")}
        tooltip={menuText(
          "If this is set, text effects will not be displayed. This can help if text is difficult to read in certain areas.",
        )}
      />
      <OptionSwitch
        checked={Settings.DisableOverviewProgressBars}
        onChange={(newValue) => (Settings.DisableOverviewProgressBars = newValue)}
        text={menuText("Disable Overview Progress Bars")}
        tooltip={menuText("If this is set, progress bars in the character overview will be hidden.")}
      />
      <OptionSwitch
        checked={Settings.ShowMiddleNullTimeUnit}
        onChange={(newValue) => (Settings.ShowMiddleNullTimeUnit = newValue)}
        text={menuText("Show all intermediary time units, even when null.")}
        tooltip={menuText("Example: 1 hour 13 seconds becomes 1 hour 0 minutes 13 seconds.")}
      />
      <Tooltip
        title={
          <Typography>
            {menuText(
              "Terminal commands and log entries will be timestamped. See https://date-fns.org/docs/Getting-Started/",
            )}
          </Typography>
        }
      >
        <TextField
          key={"timestampFormat"}
          InputProps={{
            startAdornment: (
              <Typography
                color={formatTime(timestampFormat) === "format error" && timestampFormat !== "" ? "error" : "success"}
              >
                {menuText("Timestamp format:")}&nbsp;
              </Typography>
            ),
          }}
          value={timestampFormat}
          onChange={handleTimestampFormatChange}
          placeholder="yyyy-MM-dd hh:mm:ss"
        />
      </Tooltip>
      <Typography>
        {menuText("Example timestamp: ")}
        {timestampFormat !== "" ? formatTime(timestampFormat) : menuText("no timestamp")}
      </Typography>
      <br />
    </GameOptionsPage>
  );
};
