import type { Logger } from "../../app/ports/logger";
import { pinoLogger } from "./pino";

class AppLogger implements Logger {
  debug(message: string | object): void {
    pinoLogger.debug(message);
  }
  error(message: string | object): void {
    pinoLogger.error(message);
  }
  info(message: string | object): void {
    pinoLogger.info(message);
  }
}

export const logger = new AppLogger();

export default logger;
