import React from "react";
import { Grid, Table, TableBody, TableCell, TableRow, Tooltip, Typography } from "@mui/material";

import { GoOpponent } from "@enums";
import { Go } from "../Go";
import { getOpponentStats, getScore } from "../boardAnalysis/scoring";
import { GoGameboard } from "./GoGameboard";
import { boardStyles } from "../boardState/goStyles";
import { useRerender } from "../../ui/React/hooks";
import { getBonusText, getMaxRep } from "../effects/effect";
import { formatNumber } from "../../ui/formatNumber";
import { GoScoreSummaryTable } from "./GoScoreSummaryTable";
import { getNewBoardState } from "../boardState/boardState";
import { CorruptibleText } from "../../ui/React/CorruptibleText";
import { getRecordKeys } from "../../Types/Record";
import { useGoTextTranslation } from "../../Localization/GoTranslations";

export const GoHistoryPage = (): React.ReactElement => {
  const t = useGoTextTranslation();
  useRerender(400);
  const { classes } = boardStyles({});
  const priorBoard = Go.previousGame ?? getNewBoardState(7);
  const score = getScore(priorBoard);
  const opponent = priorBoard.ai;
  const opponentsToShow = getRecordKeys(Go.stats);

  return (
    <div>
      <Grid container>
        <Grid item>
          <div className={classes.statusPageScore}>
            <Typography variant="h5">{t("Previous Subnet:")}</Typography>
            <GoScoreSummaryTable score={score} opponent={opponent} />
          </div>
        </Grid>
        <Grid item>
          <div className={`${classes.historyPageGameboard} ${classes.translucent}`}>
            <GoGameboard
              boardState={priorBoard}
              traditional={false}
              clickHandler={(x, y) => ({ x, y })}
              hover={false}
            />
          </div>
        </Grid>
      </Grid>
      <br />
      <br />
      <Typography variant="h5">{t("Faction Stats:")}</Typography>
      <Grid container style={{ maxWidth: "1020px" }}>
        {opponentsToShow.map((faction, index) => {
          const data = getOpponentStats(faction);
          return (
            <Grid item key={opponentsToShow[index]} className={classes.factionStatus}>
              <Typography>
                {" "}
                <strong className={classes.keyText}>
                  {faction === GoOpponent.w0r1d_d43m0n ? (
                    <CorruptibleText content="????????????" spoiler={false} />
                  ) : (
                    faction
                  )}
                </strong>
              </Typography>
              <Table sx={{ display: "table", mb: 1, width: "100%" }}>
                <TableBody>
                  <TableRow>
                    <TableCell className={classes.cellNone}>
                      {t("Wins:")}
                      {faction === GoOpponent.none ? t(" (Black / White)") : ""}
                    </TableCell>
                    <TableCell className={classes.cellNone}>
                      {data.wins} / {data.losses + data.wins}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className={classes.cellNone}>
                      {t("Current winstreak")}
                      {faction === GoOpponent.none ? t(" for black") : ""}:
                    </TableCell>
                    <TableCell className={classes.cellNone}>{data.winStreak}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                      {t("Highest winstreak")}
                      {faction === GoOpponent.none ? t(" for black") : ""}:
                    </TableCell>
                    <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                      {data.highestWinStreak}
                    </TableCell>
                  </TableRow>
                  <Tooltip
                    title={
                      <>
                        {t(
                          "The total number of empty points and routers <br /> you took control of, across all subnets",
                        )}
                      </>
                    }
                  >
                    <TableRow>
                      <TableCell className={classes.cellNone}>{t("Captured nodes:")}</TableCell>
                      <TableCell className={classes.cellNone}>{data.nodes}</TableCell>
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
                      <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                        {t("Node power:")}
                      </TableCell>
                      <TableCell className={`${classes.cellNone} ${classes.cellBottomPadding}`}>
                        {formatNumber(data.nodePower, 2)}
                      </TableCell>
                    </TableRow>
                  </Tooltip>
                  <Tooltip
                    title={
                      <>
                        {t("Two wins in a row against an opponent will give you")} {getMaxRep() / 200}{" "}
                        {t("reputation converted to favor with that faction (up to a max of")} {getMaxRep()}{" "}
                        {t("reputation), if you are a member of that faction.")}
                        <br />
                        {t(
                          "The rep is immediately applied as favor, meaning it will increase reputation gain right away without needing an install.",
                        )}
                      </>
                    }
                  >
                    <TableRow>
                      <Tooltip
                        title={
                          <>
                            {t("Two wins in a row against an opponent will give you")} {getMaxRep() / 200}{" "}
                            {t("reputation converted to favor with that faction (up to a max of")} {getMaxRep()}{" "}
                            {t("reputation), if you are a member of that faction.")}
                            <br />
                            {t(
                              "The rep is immediately applied as favor, meaning it will increase reputation gain right away without needing an install.",
                            )}
                          </>
                        }
                      >
                        <>
                          <TableCell className={classes.cellNone}>
                            {t("Rep converted to favor")}
                            <br />
                            {t("from winstreaks:")}
                          </TableCell>
                          <TableCell className={classes.cellNone}>
                            {data.rep ?? 0} {data.rep === getMaxRep() ? t("(max)") : ""}
                          </TableCell>
                        </>
                      </Tooltip>
                    </TableRow>
                  </Tooltip>
                </TableBody>
              </Table>
              <br />
              <Tooltip title={t("The total stat multiplier gained via your current node power.")}>
                <Typography>
                  <strong className={classes.keyText}>{t("Bonus:")}</strong>
                  <br />
                  <strong className={classes.keyText}>{t(getBonusText(faction))}</strong>
                </Typography>
              </Tooltip>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
};
