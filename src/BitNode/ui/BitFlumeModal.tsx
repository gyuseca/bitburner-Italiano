import React, { useState, useEffect } from "react";
import { Modal } from "../../ui/React/Modal";
import { Page, Router } from "../../ui/Router";
import { EventEmitter } from "../../utils/EventEmitter";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { CompletedProgramName } from "../../Enums";
import { useBitNodeTextTranslation } from "../../Localization/BitNodeTranslations";

export const BitFlumeEvent = new EventEmitter<[]>();

export function BitFlumeModal(): React.ReactElement {
  const t = useBitNodeTextTranslation();
  const [open, setOpen] = useState(false);
  function flume(): void {
    Router.toPage(Page.BitVerse, { flume: true, quick: false });
    setOpen(false);
  }

  useEffect(() => BitFlumeEvent.subscribe(() => setOpen(true)), []);

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <Typography>
        {t("WARNING: USING THIS PROGRAM WILL CAUSE YOU TO LOSE ALL OF YOUR PROGRESS ON THE CURRENT BITNODE.")}
        <br />
        <br />
        {t(
          "Do you want to travel to the BitNode Nexus? This allows you to reset the current BitNode and select a new one.",
        )}
        <br />
        <br />
        {t('You can use the "-q" option when running')} {CompletedProgramName.bitFlume}{" "}
        {t("to skip this confirmation dialog.")}
      </Typography>
      <br />
      <br />
      <Button onClick={flume}>{t("Travel to the BitVerse")}</Button>
    </Modal>
  );
}
