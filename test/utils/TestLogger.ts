/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Logger } from '@core/common';

export class TestLogger implements Logger {
  info(message: any, ...data: any[]): void {}
  error(message: any, ...data: any[]): void {}
  warn(message: any, ...data: any[]): void {}
  track(message: any, ...data: any[]): void {}
  debug(message: any, ...data: any[]): void {}
  tx(): string {
    return '';
  }
}
