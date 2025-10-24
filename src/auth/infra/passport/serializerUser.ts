import { WinstonLogger } from '@shared/infra';
import { UserTokenData } from '@user/core';
import { NotAuthenticate, Token } from '@auth/core';
import { Envs } from '@infra/libraries/config';

export const serializerUser = (user: UserTokenData): string => {
  const logger = new WinstonLogger('Passport deserializer User');
  try {
    logger.info('Genereting Serializer User');
    return Token.generate({ id: user.id, env: Envs.env() }).value;
  } catch (error) {
    logger.error(error.message);
    throw new NotAuthenticate(error.message);
  }
};
