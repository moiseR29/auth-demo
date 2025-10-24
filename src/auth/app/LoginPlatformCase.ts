import { Token } from '@auth/core';
import { Logger } from '@shared/core/common';

import {
  UserLoginPlatformCase,
  UserLoginCaseDependencies,
  UserLoginCasePayload,
} from '@user/app';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface LoginPlatformCaseDependencies extends UserLoginCaseDependencies {}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface LoginPlatformCasePayload extends UserLoginCasePayload {}

/**
 * @description case to handler login on platform
 */
export class LoginPlatformCase {
  private readonly logger: Logger;
  private readonly loginCase: UserLoginPlatformCase;

  constructor(dep: LoginPlatformCaseDependencies) {
    this.logger = dep.logger;
    this.loginCase = new UserLoginPlatformCase(dep);
  }

  /**
   *
   * @param {LoginCasePayload} payload
   * @returns {string} jwt
   */
  async execute(payload: LoginPlatformCasePayload): Promise<Token> {
    this.logger.info('Executing Login Platform Case');
    const authCaseResponse = await this.loginCase.execute(payload);
    return Token.generate(authCaseResponse.toTokenData());
  }
}
