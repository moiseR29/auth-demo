import { StringProperty } from '@shared/core/common';
import { CryptoService } from '@shared/core/utils';

export class Salt extends StringProperty {
  static default(): Salt {
    return new Salt(CryptoService.generateCode());
  }
}
