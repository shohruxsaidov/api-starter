export interface Logger {
  info(message: string | object): void;
  error(message: string | object): void;
  debug(message: string | object): void;
}
