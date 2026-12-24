import type { Bladeburner } from "../Bladeburner";

import React from "react";
import { Box, Tab, Tabs } from "@mui/material";

import { GeneralActionPage } from "./GeneralActionPage";
import { ContractPage } from "./ContractPage";
import { OperationPage } from "./OperationPage";
import { BlackOpPage } from "./BlackOpPage";
import { SkillPage } from "./SkillPage";
import { useBladeburnerTextTranslation } from "../../Localization/BladeburnerTranslations";

interface IProps {
  bladeburner: Bladeburner;
}

export function AllPages({ bladeburner }: IProps): React.ReactElement {
  const [value, setValue] = React.useState(0);
  const t = useBladeburnerTextTranslation();

  function handleChange(event: React.SyntheticEvent, tab: number): void {
    setValue(tab);
  }

  return (
    <>
      <Tabs variant="fullWidth" value={value} onChange={handleChange}>
        <Tab label={t("General")} />
        <Tab label={t("Contracts")} />
        <Tab label={t("Operations")} />
        <Tab label={t("BlackOps")} />
        <Tab label={t("Skills")} />
      </Tabs>
      <Box sx={{ p: 1 }}>
        {value === 0 && <GeneralActionPage bladeburner={bladeburner} />}
        {value === 1 && <ContractPage bladeburner={bladeburner} />}
        {value === 2 && <OperationPage bladeburner={bladeburner} />}
        {value === 3 && <BlackOpPage bladeburner={bladeburner} />}
        {value === 4 && <SkillPage bladeburner={bladeburner} />}
      </Box>
    </>
  );
}
