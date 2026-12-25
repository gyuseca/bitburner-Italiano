import { Sleeve } from "../Sleeve";
import { formatExp, formatPercent } from "../../../ui/formatNumber";
import { convertTimeMsToTimeElapsedString } from "../../../utils/StringHelperFunctions";
import { CONSTANTS } from "../../../Constants";
import { Typography } from "@mui/material";
import { StatsTable } from "../../../ui/React/StatsTable";
import { Modal } from "../../../ui/React/Modal";
import React from "react";
import { canAccessBitNodeFeature } from "../../../BitNode/BitNodeUtils";
import { useSleeveTextTranslation } from "../../../Localization/SleeveTranslations";

interface IProps {
  open: boolean;
  onClose: () => void;
  sleeve: Sleeve;
}

export function MoreStatsModal(props: IProps): React.ReactElement {
  const t = useSleeveTextTranslation();
  return (
    <Modal open={props.open} onClose={props.onClose}>
      <StatsTable
        rows={[
          [
            <>{t("Hacking")}:&nbsp;</>,
            props.sleeve.skills.hacking,
            <>&nbsp;({formatExp(props.sleeve.exp.hacking)} exp)</>,
          ],
          [
            <>{t("Strength")}:&nbsp;</>,
            props.sleeve.skills.strength,
            <>&nbsp;({formatExp(props.sleeve.exp.strength)} exp)</>,
          ],
          [
            <>{t("Defense")}:&nbsp;</>,
            props.sleeve.skills.defense,
            <>&nbsp;({formatExp(props.sleeve.exp.defense)} exp)</>,
          ],
          [
            <>{t("Dexterity")}:&nbsp;</>,
            props.sleeve.skills.dexterity,
            <>&nbsp;({formatExp(props.sleeve.exp.dexterity)} exp)</>,
          ],
          [
            <>{t("Agility")}:&nbsp;</>,
            props.sleeve.skills.agility,
            <>&nbsp;({formatExp(props.sleeve.exp.agility)} exp)</>,
          ],
          [
            <>{t("Charisma")}:&nbsp;</>,
            props.sleeve.skills.charisma,
            <>&nbsp;({formatExp(props.sleeve.exp.charisma)} exp)</>,
          ],
          [
            ...(canAccessBitNodeFeature(5)
              ? [
                  <>{t("Intelligence")}:&nbsp;</>,
                  props.sleeve.skills.intelligence,
                  <>&nbsp;({formatExp(props.sleeve.exp.intelligence)} exp)</>,
                ]
              : [<></>]),
          ],
          [<></>],
        ]}
        title={t("Stats:")}
      />
      <br />
      <StatsTable
        rows={[
          [<>{t("Hacking Level multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.hacking)],
          [<>{t("Hacking Experience multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.hacking_exp)],
          [<>{t("Strength Level multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.strength)],
          [<>{t("Strength Experience multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.strength_exp)],
          [<>{t("Defense Level multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.defense)],
          [<>{t("Defense Experience multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.defense_exp)],
          [<>{t("Dexterity Level multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.dexterity)],
          [<>{t("Dexterity Experience multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.dexterity_exp)],
          [<>{t("Agility Level multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.agility)],
          [<>{t("Agility Experience multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.agility_exp)],
          [<>{t("Charisma Level multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.charisma)],
          [<>{t("Charisma Experience multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.charisma_exp)],
          [<>{t("Faction Reputation Gain multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.faction_rep)],
          [<>{t("Company Reputation Gain multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.company_rep)],
          [<>{t("Salary multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.work_money)],
          [<>{t("Crime Money multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.crime_money)],
          [<>{t("Crime Success multiplier:")}&nbsp;</>, formatPercent(props.sleeve.mults.crime_success)],
        ]}
        title={t("Multipliers:")}
      />

      {/* Check for storedCycles to be a bit over 0 to prevent jittering */}
      {props.sleeve.storedCycles > 10 && (
        <Typography sx={{ py: 2 }}>
          {t("Bonus Time:")} {convertTimeMsToTimeElapsedString(props.sleeve.storedCycles * CONSTANTS.MilliPerCycle)}
        </Typography>
      )}
    </Modal>
  );
}
