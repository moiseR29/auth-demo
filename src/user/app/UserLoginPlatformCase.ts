import { User } from '@user/core';
import { UserLoginCase, UserLoginCasePayload } from './UserLoginCase';
import { AuthError } from '@auth/core';

export class UserLoginPlatformCase extends UserLoginCase {
  async execute(payload: UserLoginCasePayload): Promise<User> {
    const user = await super.execute(payload);

    if (user.role.isClient() && !user.verification?.isVerified())
      throw AuthError.notAuthorised('Please confirm your email');

    if (user.status.isNotActive())
      throw AuthError.notAuthorised(
        'Access denied. Please contact your client admin.',
      );

    if (user.role.isDistributor())
      throw AuthError.notAuthorised(
        'You are not authorized to use the platform',
      );

    return user;
  }
}
