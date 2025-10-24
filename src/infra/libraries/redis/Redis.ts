import { RedisClientType, createClient } from 'redis';
import { Envs } from '@infra/libraries/config';
import { RedisError } from './Error';

export class Redis {
  private _client: RedisClientType;

  constructor() {
    const { url } = Envs.redis();

    this._client = createClient({
      url,
    });

    this._client.on('error', (err) => {
      throw new RedisError(err.message);
    });

    this._client.on('connect', (err) => {
      if (err) throw new RedisError(err.message);
      console.log('Connected to Redis sucessfully');
    });
  }

  getClient(): RedisClientType {
    this._client.connect().catch((err) => new RedisError(err.message));
    return this._client;
  }
}
