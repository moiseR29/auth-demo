import { StringProperty } from '@shared/core/common';
import { UserError } from '../error';

export class Email extends StringProperty {
  constructor(email: string) {
    super(email.trim().toLocaleLowerCase());
    this.isValidate(email.trim().toLocaleLowerCase());
  }

  private isValidate(email: string): void {
    if (email.length <= 11) throw UserError.invalidEmail(email);

    return;
  }
}
