import { Strategy } from 'passport-local';
import {
  loginMobilePassport,
  loginPlatformPassport,
} from '@auth/infra/passport';

interface StrategyResponse {
  name: string;
  strategy: Strategy;
}

export class LocalStrategy {
  static createPlatform(): StrategyResponse {
    return {
      name: 'platform',
      strategy: new Strategy(
        { usernameField: 'email', passwordField: 'password' },
        async (email, password, done) => {
          try {
            const user = await loginPlatformPassport(email, password);
            done(null, user);
          } catch (error) {
            done(error);
          }
        },
      ),
    };
  }

  static createMobile(): StrategyResponse {
    return {
      name: 'mobile',
      strategy: new Strategy(
        { usernameField: 'email', passwordField: 'password' },
        async (email, password, done) => {
          try {
            const user = await loginMobilePassport(email, password);
            done(null, user);
          } catch (error) {
            done(error);
          }
        },
      ),
    };
  }
}
