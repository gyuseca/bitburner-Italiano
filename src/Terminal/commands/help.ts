import { Terminal } from "../../Terminal";
import { getCommandHelpText, getTerminalHelpText } from "../HelpText";
import { translate } from "../../Localization/Localization";

export function help(args: (string | number | boolean)[]): undefined {
  if (args.length !== 0 && args.length !== 1) {
    Terminal.error(translate("terminal.help.error.usage"));
    return;
  }
  if (args.length === 0) {
    getTerminalHelpText().forEach((line) => Terminal.print(line));
  } else {
    const cmd = args[0] + "";
    const txt = getCommandHelpText(cmd);
    if (txt == null) {
      Terminal.error(translate("terminal.help.error.missing").replace("{command}", cmd));
      return;
    }
    txt.forEach((t) => Terminal.print(t));
  }
}
