import { Token, TokenPayload } from '@auth/core';
import { CoreConfigManager } from '@shared/core/ConfigManager';
import { Logger, A_Error } from '@shared/core/common';
import { GetUserCase } from '@user/app';
import { User, UserRepository } from '@user/core';

export interface VerifyCaseDependencies {
  logger: Logger;
  userRepository: UserRepository;
}

export class VerifyTokenCase {
  private readonly logger: Logger;
  private getUserCase: GetUserCase;

  constructor(dep: VerifyCaseDependencies) {
    this.logger = dep.logger;
    this.getUserCase = new GetUserCase(dep);
  }

  async execute(tokenRaw: string): Promise<User> {
    try {
      this.logger.info('checking token');
      const token = new Token(tokenRaw);

      this.logger.info('Verifing token');
      const validToken = token.verify();

      const { env, id } = validToken as TokenPayload;

      const user = await this.getUserCase.execute({ id });

      this.logger.info('Verifing env');
      const currentEnv = CoreConfigManager.env();

      if (env !== currentEnv) {
        this.logger.info('Env Token is Invalid');
        throw A_Error.validatorError('Invalid Token');
      }

      return user;
    } catch (error) {
      this.logger.error(error.message);
      throw error;
    }
  }
}
