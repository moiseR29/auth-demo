import { Email, Password } from '@user/core';

export interface GuestUserRaw {
  email: string;
  password: string;
}

export interface GuestUserParams {
  email: Email;
  password: Password;
}

export class GuestUser {
  private _email: Email;
  private _password: Password;

  constructor(raw: GuestUserParams) {
    this._email = raw.email;
    this._password = raw.password;
  }

  get email(): Email {
    return this._email;
  }

  get password(): Password {
    return this._password;
  }

  static newFromRaw(raw: GuestUserRaw): GuestUser {
    return new GuestUser({
      email: new Email(raw.email),
      password: new Password(raw.password),
    });
  }

  static new(params: GuestUserParams): GuestUser {
    return new GuestUser(params);
  }
}
