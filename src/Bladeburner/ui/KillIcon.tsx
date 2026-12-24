import React from "react";
import { Tooltip, Typography } from "@mui/material";
import { killIcon } from "../data/Icons";
import { useBladeburnerTextTranslation } from "../../Localization/BladeburnerTranslations";

export function KillIcon(): React.ReactElement {
  const t = useBladeburnerTextTranslation();
  return <Tooltip title={<Typography>{t("This action involves retirement")}</Typography>}>{killIcon}</Tooltip>;
}
