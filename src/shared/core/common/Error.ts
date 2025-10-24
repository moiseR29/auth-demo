import { HTTP_STATUS } from '@shared/core/common';

export abstract class A_Error extends Error {
  private _status: number;

  constructor(
    message: string,
    name: string,
    status: number = HTTP_STATUS.BAD_GATEWAY,
  ) {
    super(message);
    this.name = name;
    this._status = status;
    Object.setPrototypeOf(this, A_Error.prototype);
    Error.captureStackTrace(this, this.constructor);
  }

  get status() {
    return this._status;
  }

  static CoreError(message: string): CoreError {
    return new CoreError(message);
  }

  static validatorError(message: string): ValidatorError {
    return new ValidatorError(message);
  }

  static GenericError(message: string, name = 'GENERIC_ERROR'): GenericError {
    return new GenericError(message, name);
  }

  static checkError(error: any): A_Error {
    return error instanceof A_Error
      ? (error as A_Error)
      : A_Error.GenericError(error.message || 'GENERIC');
  }

  static throwAError(error: Error, name: string): A_Error {
    return error instanceof A_Error
      ? (error as A_Error)
      : A_Error.GenericError(error.message, name);
  }

  static throwCaseError(error: Error, rror: A_Error): A_Error {
    return error instanceof A_Error ? (error as A_Error) : rror;
  }
}

class CoreError extends A_Error {
  constructor(message: string) {
    super(message, 'CORE_ERROR');
  }
}

class GenericError extends A_Error {
  constructor(message: string, name = 'GENERIC_ERROR') {
    super(message, name, HTTP_STATUS.FORBIDDEN);
  }
}

export class ValidatorError extends A_Error {
  constructor(message: string, name = 'VALIDATOR_ERROR') {
    super(message, name, HTTP_STATUS.BAD_REQUEST);
  }
}
