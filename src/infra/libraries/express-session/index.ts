import { CookieOptions, SessionOptions } from 'express-session';
import { Envs } from '@infra/libraries/config';
import { RedisStore } from '@infra/libraries/redis';

export class ExpressSession {
  static configure(): SessionOptions {
    const { expired, session_secret } = Envs.auth();
    const environment = Envs.env();

    const cookie: CookieOptions = {
      secure: true,
      path: '/',
      maxAge: Number(expired) * 24 * 60 * 60 * 1000,
      httpOnly: false,
      sameSite: 'none',
    };

    if (Envs.isLocal()) {
      cookie.domain = 'localhost';
    } else {
      cookie.domain = 'xx';
    }

    return {
      secret: session_secret,
      name: `xx_${environment}`,
      resave: false,
      saveUninitialized: false,
      cookie,
      store: RedisStore.create(),
    };
  }
}
