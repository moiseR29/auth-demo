import connectRedis from 'connect-redis';
import { Redis } from './Redis';
import { Envs } from '@infra/libraries/config';

export class RedisStore {
  static create(): connectRedis {
    const env = Envs.env();
    const { expired } = Envs.auth();

    const redis = new Redis();
    const client = redis.getClient();

    return new connectRedis({
      client,
      prefix: `auth-${env}:`,
      ttl: Number(expired) * 24 * 60 * 60,
    });
  }
}
