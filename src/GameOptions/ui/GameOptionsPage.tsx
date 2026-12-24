import { Paper, Typography } from "@mui/material";
import React from "react";
import { OptionsTabName } from "./GameOptionsRoot";
import { useMenuTextTranslation } from "../../Localization/MenuTranslations";

interface IProps {
  children: React.ReactNode;
  title: OptionsTabName;
}

export const GameOptionsPage = (props: IProps): React.ReactElement => {
  const t = useMenuTextTranslation();
  return (
    <Paper sx={{ height: "fit-content", p: 1 }}>
      <Typography variant="h6">{t(props.title)}</Typography>
      {props.children}
    </Paper>
  );
};
