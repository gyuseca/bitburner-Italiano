import type { Bladeburner } from "../Bladeburner";

import * as React from "react";
import { Typography } from "@mui/material";
import { GeneralActionElem } from "./GeneralActionElem";
import { GeneralActions } from "../data/GeneralActions";
import { useBladeburnerTextTranslation } from "../../Localization/BladeburnerTranslations";

interface GeneralActionPageProps {
  bladeburner: Bladeburner;
}

export function GeneralActionPage({ bladeburner }: GeneralActionPageProps): React.ReactElement {
  const actions = Object.values(GeneralActions);
  const t = useBladeburnerTextTranslation();
  return (
    <>
      <Typography>{t("These are generic actions that will assist you in your Bladeburner duties.")}</Typography>
      {actions.map((action) => (
        <GeneralActionElem key={action.name} bladeburner={bladeburner} action={action} />
      ))}
    </>
  );
}
