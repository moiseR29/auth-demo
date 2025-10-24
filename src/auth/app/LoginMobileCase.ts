import { Token } from '@auth/core';
import { Logger } from '@shared/core/common';

import {
  UserLoginMobileCase,
  UserLoginCaseDependencies,
  UserLoginCasePayload,
} from '@user/app';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface LoginMobileCaseDependencies extends UserLoginCaseDependencies {}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface LoginMobileCasePayload extends UserLoginCasePayload {}

/**
 * @description case to handler login on platform
 */
export class LoginMobileCase {
  private readonly logger: Logger;
  private readonly loginCase: UserLoginMobileCase;

  constructor(dep: LoginMobileCaseDependencies) {
    this.logger = dep.logger;
    this.loginCase = new UserLoginMobileCase(dep);
  }

  /**
   *
   * @param {LoginCasePayload} payload
   * @returns {string} jwt
   */
  async execute(payload: LoginMobileCasePayload): Promise<Token> {
    this.logger.info('Executing Login Mobile Case');
    const authCaseResponse = await this.loginCase.execute(payload);
    return Token.generate(authCaseResponse.toTokenData());
  }
}
