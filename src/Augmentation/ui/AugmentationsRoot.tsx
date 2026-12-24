/**
 * Root React component for the Augmentations UI page that display all of your
 * owned and purchased Augmentations and Source-Files.
 */
import React, { useState } from "react";

import { InstalledAugmentations } from "./InstalledAugmentations";
import { PlayerMultipliers } from "./PlayerMultipliers";
import { PurchasedAugmentations } from "./PurchasedAugmentations";
import { SourceFilesElement } from "./SourceFiles";

import { canGetBonus } from "../../ExportBonus";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Container from "@mui/material/Container";
import { Settings } from "../../Settings/Settings";
import { ConfirmationModal } from "../../ui/React/ConfirmationModal";
import { Player } from "@player";
import { AugmentationName } from "@enums";
import { Augmentations } from "../Augmentations";
import { CONSTANTS } from "../../Constants";
import { formatNumberNoSuffix } from "../../ui/formatNumber";
import { Info } from "@mui/icons-material";
import { Link } from "@mui/material";
import { AlertEvents } from "../../ui/React/AlertManager";
import { useCycleRerender } from "../../ui/React/hooks";
import { translateAugmentationStats, useAugmentationUITranslation } from "../../Localization/AugmentationTranslations";

const NeuroFluxDisplay = (): React.ReactElement => {
  const t = useAugmentationUITranslation();
  const level = Player.augmentations.find((e) => e.name === AugmentationName.NeuroFluxGovernor)?.level ?? 0;

  const openBloodDonation = () => {
    AlertEvents.emit(
      <>
        <Typography variant="h5">{t("Bitburner blood donation community program")}</Typography>
        <Typography>
          {t(
            "The blood donation program is a continuous real life event started on 2022-04-01. To participate, simply go donate blood, plasma, or platelets to a local organization and take a picture as proof (hide your personal information). Then, send the proof to hydroflame on reddit or discord.",
          )}
        </Typography>
        <Typography>
          {t("Currently accumulated")} {CONSTANTS.Donations} {t("donations.")}
        </Typography>
      </>,
    );
  };
  return level > 0 ? (
    <Paper sx={{ p: 1 }}>
      <Typography variant="h5" color={Settings.theme.info}>
        {t("NeuroFlux Governor - Level")} {level}
      </Typography>
      <Typography color={Settings.theme.info} whiteSpace={"pre-wrap"}>
        {translateAugmentationStats(
          AugmentationName.NeuroFluxGovernor,
          Augmentations[AugmentationName.NeuroFluxGovernor].stats,
        )}
      </Typography>
      <Typography color={Settings.theme.info}>
        {t("The power of NeuroFlux Governor increases with blood donations from players in real life.")}{" "}
        {t("Learn more")} <Link onClick={openBloodDonation}>{t("here")}</Link>
      </Typography>
    </Paper>
  ) : (
    <></>
  );
};

const EntropyDisplay = (): React.ReactElement => {
  const t = useAugmentationUITranslation();
  return Player.entropy > 0 ? (
    <Paper sx={{ p: 1 }}>
      <Typography variant="h5" color={Settings.theme.error}>
        {t("Entropy Virus - Level")} {Player.entropy}
      </Typography>
      <Typography color={Settings.theme.error}>
        <b>{t("All multipliers decreased by:")}</b>{" "}
        {formatNumberNoSuffix((1 - CONSTANTS.EntropyEffect ** Player.entropy) * 100, 3)}% {t("(multiplicative)")}
      </Typography>
    </Paper>
  ) : (
    <></>
  );
};

interface IProps {
  exportGameFn: () => void;
  installAugmentationsFn: () => void;
}

export function AugmentationsRoot(props: IProps): React.ReactElement {
  const t = useAugmentationUITranslation();
  const [installOpen, setInstallOpen] = useState(false);
  const rerender = useCycleRerender();

  function doExport(): void {
    props.exportGameFn();
    rerender();
  }

  function exportBonusStr(): string {
    if (canGetBonus()) return "(+1 favor to all factions)";
    return "";
  }

  function doInstall(): void {
    if (!Settings.SuppressBuyAugmentationConfirmation) {
      setInstallOpen(true);
    } else {
      props.installAugmentationsFn();
    }
  }

  return (
    <Container disableGutters maxWidth="lg" sx={{ mx: 0 }}>
      <Typography variant="h4">{t("Augmentations")}</Typography>
      <Box sx={{ mb: 1 }}>
        <Paper sx={{ p: 1 }}>
          <Typography variant="h5" color="primary" sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
            {t("Purchased Augmentations")}
            <Tooltip
              title={
                <>
                  <Typography>
                    {t(
                      "Below is a list of all Augmentations you have purchased but not yet installed. Click the button below to install them.",
                    )}
                  </Typography>
                  <Typography>
                    {t("WARNING: Installing your Augmentations resets most of your progress, including:")}
                  </Typography>
                  <br />
                  <Typography>{t("- Stats/Skill levels and Experience")}</Typography>
                  <Typography>{t("- Money")}</Typography>
                  <Typography>{t("- Scripts on every computer but your home computer")}</Typography>
                  <Typography>{t("- Cloud servers")}</Typography>
                  <Typography>{t("- Hacknet")}</Typography>
                  <Typography>{t("- Faction/Company reputation")}</Typography>
                  <Typography>{t("- Stocks")}</Typography>
                  <br />
                  <Typography>
                    {t(
                      "Installing Augmentations lets you start over with the perks and benefits granted by all of the Augmentations you have ever installed. Also, you will keep any scripts and RAM/Core upgrades on your home computer (but you will lose all programs besides NUKE.exe)",
                    )}
                  </Typography>
                </>
              }
            >
              <Info sx={{ ml: 1, mb: 0.5 }} color="info" />
            </Tooltip>
          </Typography>
          <ConfirmationModal
            open={installOpen}
            onClose={() => setInstallOpen(false)}
            onConfirm={props.installAugmentationsFn}
            confirmationText={
              <>
                {t("Installing will reset")}
                <br />
                <br />
                {t("- money")}
                <br />
                {t("- skill / experience")}
                <br />
                {t("- every server except home")}
                <br />
                {t("- factions and reputation")}
                <br />
                {t("- current work activity")}
                <br />
                <br />
                {t("You will keep:")}
                <br />
                <br />
                {t("- All scripts on home")}
                <br />
                {t("- home ram and cores")}
                <br />
                <br />
                {t("It is recommended to install several Augmentations at once.")}
              </>
            }
          />
          <Box sx={{ display: "grid", width: "100%", gridTemplateColumns: "1fr 1fr" }}>
            <Tooltip title={<Typography>{t("'I never asked for this'")}</Typography>}>
              <span>
                <Button sx={{ width: "100%" }} disabled={Player.queuedAugmentations.length === 0} onClick={doInstall}>
                  {t("Install Augmentations")}
                </Button>
              </span>
            </Tooltip>
            <Tooltip title={<Typography>{t("It's always a good idea to backup/export your save!")}</Typography>}>
              <Button sx={{ width: "100%", color: Settings.theme.successlight }} onClick={doExport}>
                {t("Backup Save")} {t(exportBonusStr())}
              </Button>
            </Tooltip>
          </Box>
        </Paper>
        {Player.queuedAugmentations.length > 0 ? (
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 3fr" }}>
            <PurchasedAugmentations />
            <PlayerMultipliers />
          </Box>
        ) : (
          <Paper sx={{ p: 1 }}>
            <Typography>{t("No Augmentations have been purchased yet")}</Typography>
          </Paper>
        )}
      </Box>

      <Box
        sx={{
          my: 1,
          display: "grid",
          gridTemplateColumns: `repeat(${
            +!!((Player.augmentations.find((e) => e.name === AugmentationName.NeuroFluxGovernor)?.level ?? 0) > 0) +
            +!!(Player.entropy > 0)
          }, 1fr)`,
          gap: 1,
        }}
      >
        <NeuroFluxDisplay />
        <EntropyDisplay />
      </Box>

      <Box>
        <InstalledAugmentations />
      </Box>
      <SourceFilesElement />
    </Container>
  );
}
