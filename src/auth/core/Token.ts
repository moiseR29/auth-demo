import {
  HTTP_STATUS,
  IDontKnowAdditionals,
  A_Error,
  StringProperty,
} from '@shared/core/common';
import { CryptoService } from '@shared/core/utils';

export class TokenErrorValidation extends A_Error {
  constructor() {
    super('Token is invalid', 'TOKEN_ERROR', HTTP_STATUS.UNAUTHORIZED);
  }
}

export interface TokenPayload {
  id: number;
  env: string;
}

export class Token extends StringProperty {
  static generate(payload: IDontKnowAdditionals): Token {
    return new Token(CryptoService.generateJWT(payload));
  }

  verify(): IDontKnowAdditionals {
    try {
      return CryptoService.verify(this.value) as IDontKnowAdditionals;
    } catch (error) {
      throw new TokenErrorValidation();
    }
  }
}
