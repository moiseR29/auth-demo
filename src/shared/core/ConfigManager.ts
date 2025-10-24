import Config from 'config';

export interface AuthConfig {
  secret: string;
  expired: number; // expressed on days
  session_secret: string;
}

/**
 * TODO: ONLY CONFIGURATION THAT NEED CORE LAYER
 * */
export class ConfigManager {
  auth(): AuthConfig {
    return Config.get('auth');
  }

  env(): string {
    const ev = Config.get('env') as string;
    return ['dev', 'development'].includes(ev) ? 'dev' : ev;
  }

  isProd(): boolean {
    return this.env() === 'prod';
  }

  isLocal(): boolean {
    return this.env() === 'dev';
  }
}

const i: ConfigManager = new ConfigManager();
export { i as CoreConfigManager };
