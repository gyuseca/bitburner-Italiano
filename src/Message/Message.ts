import { FilePath, asFilePath } from "../Paths/FilePath";
import { MessageFilename, FactionName } from "@enums";
import { translateMessage } from "../Localization/MessageTranslations";

export class Message {
  // Name of Message file
  filename: MessageFilename & FilePath;

  // The text contains in the Message
  private readonly englishText: string;

  get msg(): string {
    return translateMessage(this.filename, this.englishText);
  }

  // Faction hinted at by the message
  factionRumors: FactionName[];

  constructor(filename: MessageFilename, msg: string, factionRumor?: FactionName) {
    this.filename = asFilePath(filename);
    this.englishText = msg;
    this.factionRumors = factionRumor ? [factionRumor] : [];
  }
}
