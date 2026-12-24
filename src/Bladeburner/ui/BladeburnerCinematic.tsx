import React from "react";
import { FactionName } from "@enums";
import { Page, Router } from "../../ui/Router";
import { CinematicText } from "../../ui/React/CinematicText";
import { useBladeburnerTextTranslation } from "../../Localization/BladeburnerTranslations";

export function BladeburnerCinematic(): React.ReactElement {
  const t = useBladeburnerTextTranslation();
  return (
    <CinematicText
      lines={[
        t(`In the middle of the 21st century, ${FactionName.OmniTekIncorporated} advanced robot evolution `),
        t("with their Synthoids (synthetic androids), a being virtually identical to a human."),
        "------",
        t("Their sixth-generation Synthoids, called MK-VI, were stronger, faster, and more "),
        t("intelligent than humans. Many argued that the MK-VI Synthoids were the first "),
        t("example of sentient AI."),
        "------",
        t("Unfortunately, in 2070 a terrorist group called Ascendis Totalis hacked into "),
        t(`${FactionName.OmniTekIncorporated} and uploaded a rogue AI into their Synthoid manufacturing `),
        t("facilities."),
        "------",
        t("The MK-VI Synthoids infected by the rogue AI turned hostile toward humanity, "),
        t("initiating the deadliest conflict in human history. This dark chapter is now known as "),
        t("the Synthoid Uprising."),
        "------",
        t("In the aftermath of the Uprising, further manufacturing of Synthoids with advanced "),
        t("AI was banned. MK-VI Synthoids that did not have the rogue Ascendis Totalis AI were"),
        t("allowed to continue their existence."),
        "------",
        t("The Intelligence community believes that not all of the rogue MK-VI Synthoids from "),
        t("the Uprising were found and destroyed, and that many of them are blending in as"),
        t(`normal humans in society today. As a result, many nations have created ${FactionName.Bladeburners}`),
        t("divisions, special units tasked with investigating and dealing with Synthoid threats."),
      ]}
      onDone={() => {
        Router.toPage(Page.Terminal);
      }}
    />
  );
}
