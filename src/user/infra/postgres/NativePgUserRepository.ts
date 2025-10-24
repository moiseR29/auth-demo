import { PoolClient } from 'pg';
import { Logger } from '@shared/core/common';

interface GetUserModel {
  id: number;
  email: string;
  password: string;
  salt: string;
  role: string;
  status: number;
  is_verified: boolean;
  city_id?: number;
  client_id?: number;
  document_provided: boolean;
}

export class PgUserNative {
  private readonly logger: Logger;
  private readonly pgClient: PoolClient;

  constructor(logger: Logger, client: PoolClient) {
    this.logger = logger;
    this.pgClient = client;
  }

  async getUserByEmail(email: string): Promise<GetUserModel | undefined> {
    const query = `
SELECT
    u.id,
    u.email,
    u.password,
    u.salt,
    u.role,
    u.status,
    u.is_verified,
    u.city_id,
    u.client_id,
    EXISTS (
        SELECT 1
        FROM "Document" d
        WHERE d.user_id = u.id
    ) AS document_provided
FROM "User" u
WHERE u.email = $1;`;

    this.logger.info(query);
    const result = await this.pgClient.query(query, [email]);
    if (!result.rows.length) return undefined;
    return result.rows[0] as GetUserModel;
  }

  async getUserById(id: number): Promise<GetUserModel | undefined> {
    const query = `
SELECT
    u.id,
    u.email,
    u.password,
    u.salt,
    u.role,
    u.status,
    u.is_verified,
    u.city_id,
    u.client_id,
    EXISTS (
        SELECT 1
        FROM "Document" d
        WHERE d.user_id = u.id
    ) AS document_provided
FROM "User" u
WHERE u.id = $1;`;

    this.logger.info(query);
    const result = await this.pgClient.query(query, [id]);
    if (!result.rows.length) return undefined;
    return result.rows[0] as GetUserModel;
  }
}
