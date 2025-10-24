import { WinstonLogger } from '@shared/infra';
import { PgUserRepository } from '@user/infra/postgres';
/* import { LoginCase } from '@auth/app'; */
import { UserLoginMobileCase, UserLoginPlatformCase } from '@user/app';
import { Postgres } from '@infra/libraries/postgres';

export const loginPlatformPassport = async (
  email: string,
  password: string,
) => {
  const logger = new WinstonLogger('LoginPassport');
  let pgClient: any;

  try {
    pgClient = await Postgres.create();

    const userRepository = new PgUserRepository({
      client: pgClient,
      logger,
    });

    const dependencies = {
      logger,
      userRepository: userRepository,
    };

    const loginCase = new UserLoginPlatformCase(dependencies);

    const user = await loginCase.execute({ email, password });

    return user.toTokenData();
  } catch (error) {
    // @ts-ignore
    logger.error(error.message);
    throw error;
  } finally {
    try {
      await pgClient.release();
    } catch (error) {
      logger.error(error.message);
    }
  }
};

export const loginMobilePassport = async (email: string, password: string) => {
  const logger = new WinstonLogger('LoginPassport');
  let pgClient: any;

  try {
    pgClient = await Postgres.create();

    const userRepository = new PgUserRepository({
      client: pgClient,
      logger,
    });

    const dependencies = {
      logger,
      userRepository: userRepository,
    };

    const loginCase = new UserLoginMobileCase(dependencies);

    const user = await loginCase.execute({ email, password });

    return user.toTokenData();
  } catch (error) {
    // @ts-ignore
    logger.error(error.message);
    throw error;
  } finally {
    try {
      await pgClient.release();
    } catch (error) {
      logger.error(error.message);
    }
  }
};
