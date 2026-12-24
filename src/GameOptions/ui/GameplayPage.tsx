import React from "react";
import { OptionSwitch } from "../../ui/React/OptionSwitch";
import { Settings } from "../../Settings/Settings";
import { GameOptionsPage } from "./GameOptionsPage";
import { Player } from "@player";
import { toggleSuppressErrorModals } from "../../ErrorHandling/ErrorState";
import { useMenuTextTranslation } from "../../Localization/MenuTranslations";

export const GameplayPage = (): React.ReactElement => {
  const t = useMenuTextTranslation();
  const toggleSuppressErrorModalsSetting = (newValue: boolean): void => {
    Settings.SuppressErrorModals = newValue;
    toggleSuppressErrorModals(newValue, true);
  };
  return (
    <GameOptionsPage title="Gameplay">
      <OptionSwitch
        checked={Settings.SuppressMessages}
        onChange={(newValue) => (Settings.SuppressMessages = newValue)}
        text={t("Suppress story messages")}
        tooltip={
          <>
            {t(
              "If this is set, then any messages you receive will not appear as popups on the screen. They will still get sent to your home computer as '.msg' files and can be viewed with the 'cat' Terminal command.",
            )}
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressFactionInvites}
        onChange={(newValue) => (Settings.SuppressFactionInvites = newValue)}
        text={t("Suppress faction invites")}
        tooltip={
          <>
            {t(
              "If this is set, then any faction invites you receive will not appear as popups on the screen. Your outstanding faction invites can be viewed in the 'Factions' page.",
            )}
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressTravelConfirmation}
        onChange={(newValue) => (Settings.SuppressTravelConfirmation = newValue)}
        text={t("Suppress travel confirmations")}
        tooltip={
          <>
            {t(
              "If this is set, the confirmation message before traveling will not show up. You will automatically be deducted the travel cost as soon as you click.",
            )}
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressBuyAugmentationConfirmation}
        onChange={(newValue) => (Settings.SuppressBuyAugmentationConfirmation = newValue)}
        text={t("Suppress augmentations confirmation")}
        tooltip={<>{t("If this is set, the confirmation message before buying augmentation will not show up.")}</>}
      />
      <OptionSwitch
        checked={Settings.SuppressTIXPopup}
        onChange={(newValue) => (Settings.SuppressTIXPopup = newValue)}
        text={t("Suppress TIX messages")}
        tooltip={<>{t("If this is set, the stock market will never create any popup.")}</>}
      />
      <OptionSwitch
        checked={Settings.SuppressErrorModals}
        onChange={toggleSuppressErrorModalsSetting}
        text={t("Suppress error modals")}
        tooltip={
          <>
            {t(
              'If this is set, script errors will never create any popups. The errors can still be seen on the "Recent Errors" tab in the Active Scripts page.',
            )}
          </>
        }
      />
      <OptionSwitch
        checked={Settings.SuppressLoadPopups}
        onChange={(newValue) => (Settings.SuppressLoadPopups = newValue)}
        text={t("Suppress pop-ups on game start")}
        tooltip={
          <>
            {t(
              "If this is set, the offline progress summary will not be shown when the game loads, and work in progress will continue unfocused instead of opening the work page. This also hides the dev branch info pop-up for those using a beta build, as well as several pop-ups that only occur deep in endgame.",
            )}
          </>
        }
      />
      {Player.bladeburner && (
        <OptionSwitch
          checked={Settings.SuppressBladeburnerPopup}
          onChange={(newValue) => (Settings.SuppressBladeburnerPopup = newValue)}
          text={t("Suppress bladeburner popup")}
          tooltip={
            <>
              {t(
                "If this is set, then having your Bladeburner actions interrupted by being busy with something else will not display a popup message.",
              )}
            </>
          }
        />
      )}
    </GameOptionsPage>
  );
};
