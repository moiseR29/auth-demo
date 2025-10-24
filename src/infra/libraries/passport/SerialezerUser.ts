import passport from 'passport';
import { UserTokenData } from '@user/core';
import { deserializerUser, serializerUser } from '@auth/infra/passport';

interface PassportSerializerData {
  token: string;
}

/**
 * these methods are used by passport, to couple them to the use of the sessions.
 *
 */
export class PassportSerializer {
  static configure() {
    /**
     *
     * this method which is used to add data to the session.
     */
    passport.serializeUser(function (user, done) {
      const userJson = user as UserTokenData;
      const passportData: PassportSerializerData = {
        token: serializerUser(userJson),
      };
      done(null, passportData);
    });

    /**
     *
     * - this method which validates the session data.
     */
    passport.deserializeUser(async function (data, done) {
      try {
        const token = (data as PassportSerializerData).token;
        const user = await deserializerUser(token);
        done(null, user);
      } catch (error) {
        done(error);
      }
    });
  }
}
