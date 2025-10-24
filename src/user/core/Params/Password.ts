import { StringProperty } from '@shared/core/common';
import { CryptoService } from '@shared/core/utils';
import { Salt } from './Salt';
import { UserError } from '../error';

export class Password extends StringProperty {
  constructor(password: string) {
    super(password);
    this.isValidate(password);
  }

  private isValidate(password: string): void {
    if (password.length <= 4) throw UserError.invalidPassword();
  }

  changePassword(password: string): void {
    this.isValidate(password);
    this._value = password;
  }

  validatePassword(password: string, salt: Salt): boolean {
    return this.value === this.crypt(password, salt);
  }

  crypt(password: string, salt: Salt): string {
    const result = CryptoService.crypt(password, salt.value);
    return result;
  }
}
