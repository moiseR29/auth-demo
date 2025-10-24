import { HTTP_STATUS, A_Error } from '@shared/core/common';

export class AuthError {
  static invalidEmail(email: string): InvalidEmail {
    return new InvalidEmail(email);
  }

  static emailOrPasswordInvalid(): EmailOrPasswordInvalid {
    return new EmailOrPasswordInvalid();
  }

  static accountDisabled(): AccountDisabled {
    return new AccountDisabled();
  }

  static recruiterRoleInvalidAction(): RecruiterRoleInvalidAction {
    return new RecruiterRoleInvalidAction();
  }

  static notAuthorised(message: string): NotAuthorized {
    return new NotAuthorized(message);
  }

  static notAuthenticate(message: string): NotAuthenticate {
    return new NotAuthenticate(message);
  }
}

export class InvalidEmail extends A_Error {
  constructor(email: string) {
    super(`The ${email} is invalid`, 'AUTH_ERROR', HTTP_STATUS.BAD_REQUEST);
    Object.setPrototypeOf(this, InvalidEmail.prototype);
  }
}

export class EmailOrPasswordInvalid extends A_Error {
  constructor() {
    super(`Invalid email or password`, 'AUTH_ERROR', HTTP_STATUS.BAD_REQUEST);
    Object.setPrototypeOf(this, EmailOrPasswordInvalid.prototype);
  }
}

export class AccountDisabled extends A_Error {
  constructor() {
    super(
      `The account has been disabled`,
      'AUTH_ERROR',
      HTTP_STATUS.UNAUTHORIZED,
    );
    Object.setPrototypeOf(this, AccountDisabled.prototype);
  }
}

export class RecruiterRoleInvalidAction extends A_Error {
  constructor() {
    super(
      `The recruiter role can not have active accounts`,
      'AUTH_ERROR',
      HTTP_STATUS.UNAUTHORIZED,
    );
    Object.setPrototypeOf(this, RecruiterRoleInvalidAction.prototype);
  }
}

export class NotAuthorized extends A_Error {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', HTTP_STATUS.UNAUTHORIZED);
    Object.setPrototypeOf(this, RecruiterRoleInvalidAction.prototype);
  }
}

export class NotAuthenticate extends A_Error {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', HTTP_STATUS.BAD_REQUEST);
    Object.setPrototypeOf(this, RecruiterRoleInvalidAction.prototype);
  }
}
