import { HTTP_STATUS, A_Error } from '@shared/core/common';

export class UserError {
  static userNotFound(): UserNotFound {
    return new UserNotFound();
  }

  static invalidEmail(email: string): InvalidEmail {
    return new InvalidEmail(email);
  }

  static invalidPassword(): InvalidPassword {
    return new InvalidPassword();
  }
}

export class UserNotFound extends A_Error {
  constructor() {
    super(`Invalid email or password`, 'USER_ERROR', HTTP_STATUS.NOT_FOUND);
    Object.setPrototypeOf(this, UserNotFound.prototype);
  }
}

export class InvalidEmail extends A_Error {
  constructor(email: string) {
    super(`The ${email} is invalid`, 'USER_ERROR', HTTP_STATUS.NOT_ACCEPTABLE);
    Object.setPrototypeOf(this, InvalidEmail.prototype);
  }
}

export class InvalidPassword extends A_Error {
  constructor() {
    super(`The password is invalid`, 'USER_ERROR', HTTP_STATUS.NOT_ACCEPTABLE);
    Object.setPrototypeOf(this, InvalidEmail.prototype);
  }
}
