import { WinstonLogger } from '@shared/infra';
import { PgUserRepository } from '@user/infra/postgres';
import { VerifyTokenCase } from '@auth/app';
import { Postgres } from '@infra/libraries/postgres';

export const deserializerUser = async (token: string) => {
  const logger = new WinstonLogger('Passport deserializer User');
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

    const getUserCase = new VerifyTokenCase(dependencies);

    const user = await getUserCase.execute(token);

    return user.toTokenData();
  } catch (error) {
    logger.error(error.message);
    throw error;
  } finally {
    await pgClient.release();
  }
};
