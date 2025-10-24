import { HTTP_STATUS, A_Error } from '@shared/core/common';

export class PostgresError extends A_Error {
  constructor(message: string) {
    super(message, 'POSTGRES_ERROR', HTTP_STATUS.INTERNAL_ERROR);
    Object.setPrototypeOf(this, PostgresError.prototype);
  }
}
