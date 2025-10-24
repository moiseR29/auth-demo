import { Pool, PoolClient } from 'pg';
import { Envs } from '@infra/libraries/config';
import { PostgresError } from './Error';

export class Postgres {
  private _pool: Pool;

  constructor() {
    /*     const { host, database, port, user, password } = Envs.db(); */
    this._pool = new Pool(Envs.db());
  }

  private get pool(): Pool {
    return this._pool;
  }

  async getClient(): Promise<PoolClient> {
    try {
      const client = this.pool.connect();
      return client;
    } catch (error) {
      // @ts-ignore
      throw new PostgresError(error.message);
    }
  }

  static async create(): Promise<PoolClient> {
    try {
      const pg: Postgres = new Postgres();
      return await pg.getClient();
    } catch (error) {
      console.error(error.message);
      throw new PostgresError(error.message);
    }
  }
}
