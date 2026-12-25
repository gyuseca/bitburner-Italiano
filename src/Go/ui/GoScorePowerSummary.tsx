import type { GoScore } from "../Types";

import React from "react";
import { Table, TableBody, TableCell, TableRow, Typography, Tooltip } from "@mui/material";

import { Player } from "@player";
import { GoOpponent, GoColor } from "@enums";
import { Go } from "../Go";
import { getBonusText, getDifficultyMultiplier, getMaxRep, getWinstreakMultiplier } from "../effects/effect";
import { boardStyles } from "../boardState/goStyles";
import { formatNumber } from "../../ui/formatNumber";
import { getOpponentStats } from "../boardAnalysis/scoring";
import { getEnumHelper } from "../../utils/EnumHelper";
import { useGoTextTranslation } from "../../Localization/GoTranslations";

interface Props {
  finalScore: GoScore;
  opponent: GoOpponent;
}

export const GoScorePowerSummary = ({ finalScore, opponent }: Props) => {
  const t = useGoTextTranslation();
  const { classes } = boardStyles({});
  const status = getOpponentStats(opponent);
  const winStreak = status.winStreak;
  const oldWinStreak = status.winStreak;
  const nodePower = formatNumber(status.nodePower, 2);
  const blackScore = finalScore[GoColor.black];
  const whiteScore = finalScore[GoColor.white];
  const faction = getEnumHelper("FactionName").getMember(opponent);

  const difficultyMultiplier = getDifficultyMultiplier(whiteScore.komi, Go.currentGame.board[0].length);
  const winstreakMultiplier = getWinstreakMultiplier(winStreak, oldWinStreak);
  const nodePowerIncrease = formatNumber(blackScore.sum * difficultyMultiplier * winstreakMultiplier, 2);
  const showFavorGain = faction && winStreak > 0 && winStreak % 2 === 0 && Player.factions.includes(faction);

  return (
    <>
      <Typography>
        <strong>{t("Subnet power gained:")}</strong>
      </Typography>
      <br />
      <Table sx={{ display: "table", mb: 1, width: "100%" }}>
        <TableBody>
          <Tooltip title={t("The total number of empty points and routers you took control of on this subnet")}>
            <TableRow>
              <TableCell className={classes.cellNone}>{t("Nodes Captured:")}</TableCell>
              <TableCell className={classes.cellNone}>{blackScore.sum}</TableCell>
            </TableRow>
          </Tooltip>
          <Tooltip title={t("The difficulty multiplier for this opponent faction")}>
            <TableRow>
              <TableCell className={classes.cellNone}>{t("Difficulty Multiplier:")}</TableCell>
              <TableCell className={classes.cellNone}>{formatNumber(difficultyMultiplier, 2)}x</TableCell>
            </TableRow>
          </Tooltip>
          <TableRow>
            <TableCell className={classes.cellNone}>{t(winStreak >= 0 ? "Win Streak:" : "Loss Streak:")}</TableCell>
            <TableCell className={classes.cellNone}>{winStreak}</TableCell>
          </TableRow>
          <Tooltip
            title={
              <>
                {t(
                  "Consecutive wins award progressively higher multipliers for node power. Coming back from a loss streak also gives an extra bonus.",
                )}
              </>
            }
          >
            <TableRow>
              <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                {t(winStreak >= 0 ? "Win Streak Multiplier:" : "Loss Streak Multiplier:")}
              </TableCell>
              <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                {formatNumber(winstreakMultiplier, 2)}x
              </TableCell>
            </TableRow>
          </Tooltip>
          <Tooltip
            title={
              <>
                {t(
                  "Node power is what stat bonuses scale from, and is gained on each completed subnet. <br />It is calculated from the number of nodes you control, multiplied by modifiers for the <br />opponent difficulty, if you won or lost, and your current winstreak.",
                )}
              </>
            }
          >
            <TableRow>
              <TableCell className={classes.cellNone}>{t("Node power gained:")}</TableCell>
              <TableCell className={classes.cellNone}>{nodePowerIncrease}</TableCell>
            </TableRow>
          </Tooltip>
          <Tooltip title={t("Your total node power from all subnets")}>
            <TableRow>
              <TableCell className={classes.cellNone}>{t("Total node power:")}</TableCell>
              <TableCell className={classes.cellNone}>{nodePower}</TableCell>
            </TableRow>
          </Tooltip>
        </TableBody>
      </Table>
      {showFavorGain ? (
        <Tooltip
          title={
            <>
              {t("Two wins in a row against an opponent will give you")} {getMaxRep() / 200}{" "}
              {t("rep converted to favor with that faction (up to a max of")} {getMaxRep()}{" "}
              {t("reputation), if you are a member of that faction.")}
              <br />
              {t(
                "The rep is immediately applied as favor, meaning it will increase reputation gain right away without needing an install.",
              )}
            </>
          }
        >
          <Typography className={`${classes.inlineFlexBox} ${classes.keyText}`}>
            <span>{t("Winstreak Bonus: ")}</span>
            <span>
              {getMaxRep() / 200} {t("reputation converted to favor")}
            </span>
          </Typography>
        </Tooltip>
      ) : (
        ""
      )}
      <Tooltip title={t("The total stat multiplier gained via your current node power.")}>
        <Typography className={`${classes.inlineFlexBox} ${classes.keyText}`}>
          <span>{t("New Total Bonus: ")}</span>
          <span>{getBonusText(opponent)}</span>
        </Typography>
      </Tooltip>
    </>
  );
};
