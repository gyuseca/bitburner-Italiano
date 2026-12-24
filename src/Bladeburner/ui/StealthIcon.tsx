import React from "react";
import { stealthIcon } from "../data/Icons";

import { Tooltip, Typography } from "@mui/material";
import { useBladeburnerTextTranslation } from "../../Localization/BladeburnerTranslations";

export function StealthIcon(): React.ReactElement {
  const t = useBladeburnerTextTranslation();
  return <Tooltip title={<Typography>{t("This action involves stealth")}</Typography>}>{stealthIcon}</Tooltip>;
}
