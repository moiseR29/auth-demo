import { v4 as uuidv4 } from 'uuid';
import { Logger } from '@shared/core/common';
import {
  WinstonLoggerClient,
  WinstonLoggerCreator,
} from '@infra/libraries/winston';

export class WinstonLogger implements Logger {
  private log: WinstonLoggerClient;
  private _name: string;

  constructor(name: string, tx: string = uuidv4()) {
    this._name = name;
    this.log = WinstonLoggerCreator.create(name, tx);
  }

  track(message: any, ...data: any[]): void {
    this.log.info(message, ...data);
  }

  debug(message: any, ...data: any[]): void {
    this.log.debug(message, ...data);
  }

  info(message: any, ...data: any[]): void {
    this.log.info(message, ...data);
  }

  error(message: any, ...data: any[]): void {
    this.log.error(message, ...data);
  }

  warn(message: any, ...data: any[]): void {
    this.log.warn(message, ...data);
  }

  tx(): string {
    return uuidv4();
  }
}
