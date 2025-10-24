import { A_Error } from '@shared/core/common';
import { Request, Response, NextFunction } from 'express';

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.isAuthenticated()) {
    next(A_Error.GenericError('USER NOT AUTHENTICATE'));
  }

  next();
};
