import { User } from '@user/core';
import { UserLoginCase, UserLoginCasePayload } from './UserLoginCase';
import { AuthError } from '@auth/core';

export class UserLoginMobileCase extends UserLoginCase {
  async execute(payload: UserLoginCasePayload): Promise<User> {
    const user = await super.execute(payload);

    if (user.role.isClient())
      throw AuthError.notAuthorised(
        'The user role are not allowed to login on app',
      );

    return user;
  }
}
