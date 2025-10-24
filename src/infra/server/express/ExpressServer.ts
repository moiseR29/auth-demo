import express, {
  Application,
  json,
  urlencoded,
  Router,
  Request,
  Response,
  NextFunction,
} from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import session from 'express-session';
import passport from 'passport';
import cookieParser from 'cookie-parser';

import { HTTP_STATUS, A_Error } from '@shared/core/common';
import { authToken } from '@infra/server/express/middlewares/Auth';
import { LocalStrategy } from '@infra/libraries/passport';

import { AuthExpressRouter } from '@auth/infra/express';
import { PassportSerializer } from '@infra/libraries/passport/SerialezerUser';
import { ExpressSession } from '@infra/libraries/express-session';
import { Cors } from '@infra/libraries/cors';

export class ExpressServer {
  private app: Application;

  constructor() {
    this.app = express();
  }

  private config(): ExpressServer {
    this.app.use(helmet());
    this.app.use(json());
    this.app.use(cors(Cors.configure()));
    this.app.use(cookieParser());
    this.app.use(urlencoded({ extended: true }));
    this.app.use(morgan('tiny'));
    this.app.set('trust proxy', 1);
    this.app.use(session(ExpressSession.configure()));

    this.app.use(passport.initialize());
    this.app.use(passport.session());

    const mobile = LocalStrategy.createMobile();
    const platform = LocalStrategy.createPlatform();
    passport.use(mobile.name, mobile.strategy);
    passport.use(platform.name, platform.strategy);
    PassportSerializer.configure();

    return this;
  }

  private apiRouters(): Array<Router> {
    return [AuthExpressRouter.create()];
  }

  private configRouter(): ExpressServer {
    this.app.use(authToken);
    this.app.use(this.apiRouters());
    this.app.use('*', (req: Request, res: Response) =>
      res.status(HTTP_STATUS.BAD_GATEWAY).send('Endpoint Not Found'),
    );
    this.app.use(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      (err: any, req: Request, res: Response, next: NextFunction) => {
        const parseError = A_Error.checkError(err);
        return res
          .status(parseError.status)
          .send({ message: parseError.message, name: parseError.name });
      },
    );
    return this;
  }

  private get server(): Application {
    return this.app;
  }

  static create(): Application {
    const expressServer = new ExpressServer();
    return expressServer.config().configRouter().server;
  }
}
