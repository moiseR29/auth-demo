import { Router } from 'express';
import passport from 'passport';

import { validatorSession, authenticate, logout } from '../passport';

export class AuthExpressRouter {
  static create(): Router {
    const router = Router();

    router.post('/login', passport.authenticate('platform'), validatorSession);
    router.post(
      '/login/mobile',
      passport.authenticate('mobile'),
      validatorSession,
    );
    router.post('/verify', authenticate, validatorSession);
    router.post('/logout', authenticate, logout);

    router.get('/health-check', (req, res) => {
      res.status(200).send('OK');
    });

    return router;
  }
}
