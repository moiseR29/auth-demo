import { HTTP_STATUS } from '@shared/core/common';
import { WinstonLogger } from '@shared/infra';
import { Request, Response, NextFunction } from 'express';

export const validatorSession = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const logger = new WinstonLogger('validatorSession');
  try {
    logger.info('validating session');
    logger.info(req.user);
    return res.status(HTTP_STATUS.OK).send(req.user);
  } catch (error) {
    next(error);
  }
};
