import { User, UserRepository } from '@user/core';
import { PgUserNative } from './NativePgUserRepository';
import { Logger } from '@shared/core/common';
import { PoolClient } from 'pg';

interface UserPgRepositoryDependencies {
  logger: Logger;
  client: PoolClient;
}

export class PgUserRepository implements UserRepository {
  private readonly logger: Logger;
  private readonly pgNative: PgUserNative;

  constructor(dep: UserPgRepositoryDependencies) {
    this.logger = dep.logger;
    this.pgNative = new PgUserNative(dep.logger, dep.client);
  }

  async getUserById(id: number): Promise<User | undefined> {
    try {
      const userModel = await this.pgNative.getUserById(id);

      if (!userModel) return undefined;

      return User.newFromRaw({
        email: userModel.email,
        id: userModel.id,
        password: userModel.password,
        role: userModel.role,
        status: userModel.status,
        salt: userModel.salt,
        cityId: userModel.city_id,
        clientId: userModel.client_id,
        verification: {
          documents: userModel.document_provided,
          verified: userModel.is_verified,
        },
      });
    } catch (error) {
      this.logger.error(error.message);
      throw new Error(`POSTGRES: ${error.message}`);
    }
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    try {
      const userModel = await this.pgNative.getUserByEmail(email);

      if (!userModel) return undefined;

      return User.newFromRaw({
        email: userModel.email,
        id: userModel.id,
        password: userModel.password,
        role: userModel.role,
        status: userModel.status,
        salt: userModel.salt,
        cityId: userModel.city_id,
        clientId: userModel.client_id,
        verification: {
          documents: userModel.document_provided,
          verified: userModel.is_verified,
        },
      });
    } catch (error) {
      this.logger.error(error.message);
      throw new Error(`POSTGRES: ${error.message}`);
    }
  }
}
