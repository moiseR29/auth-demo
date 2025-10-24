import { HTTP_STATUS, A_Error } from '@shared/core/common';

export class RedisError extends A_Error {
  constructor(message: string) {
    super(message, 'REDIS_ERROR', HTTP_STATUS.INTERNAL_ERROR);
    Object.setPrototypeOf(this, RedisError.prototype);
  }
}
