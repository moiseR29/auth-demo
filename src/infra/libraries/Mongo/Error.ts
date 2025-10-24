import { HTTP_STATUS, A_Error } from '@shared/core/common';

export class MongoError extends A_Error {
  constructor(message: string) {
    super(message, 'MONGO_ERROR', HTTP_STATUS.INTERNAL_ERROR);
    Object.setPrototypeOf(this, MongoError.prototype);
  }
}
