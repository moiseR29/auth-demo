import { HTTP_STATUS, A_Error } from '@shared/core/common';
import { Request, Response, NextFunction } from 'express';

export const logout = (req: Request, res: Response, next: NextFunction) => {
  req.logout(function (err) {
    if (err) next(A_Error.GenericError(err));
    return res.sendStatus(HTTP_STATUS.OK);
  });
};
