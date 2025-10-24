import Config from 'config';
import { ConfigManager } from '@shared/core/ConfigManager';

interface PostgresConnection {
  host: string;
  port: number;
  password: string;
  user: string;
  database: string;
}

interface MongoConfig {
  url: string;
  db: string;
  collection: string;
}

interface RedisConfig {
  url: string;
}

class Envs extends ConfigManager {
  constructor() {
    super();
  }

  db(): PostgresConnection {
    return Config.get('postgres');
  }

  /**
   * @deprecated
   */
  mongo(): MongoConfig {
    return Config.get('mongo');
  }

  redis(): RedisConfig {
    return Config.get('redis');
  }
}

const i: Envs = new Envs();
export { i as Envs };
