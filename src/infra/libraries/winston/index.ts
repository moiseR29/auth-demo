import {
  createLogger,
  format,
  Logger as WinstonLoggerClient,
  transport as WinstonTransport,
  transports,
} from 'winston';

const { combine, timestamp, printf } = format;

const prettyFormat = printf(({ level, message, timestamp }: any) => {
  return `${timestamp} | ${level} | ${message}`;
});

export { WinstonLoggerClient };

export class WinstonLoggerCreator {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  static create(flowName: string, tx: string): WinstonLoggerClient {
    const transs: Array<WinstonTransport> = [
      new transports.Console({
        format: combine(
          timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
          format.json(),
          prettyFormat,
        ),
      }),
    ];

    return createLogger({
      transports: transs,
      level: 'info',
      format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.json(),
      ),
    });
  }
}
