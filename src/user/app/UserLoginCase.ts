import { Logger } from '@shared/core/common';
import { UserError, UserRepository, GuestUser, User } from '@user/core';
import { AuthError } from '@auth/core';

export interface UserLoginCaseDependencies {
  logger: Logger;
  userRepository: UserRepository;
}

export interface UserLoginCasePayload {
  email: string;
  password: string;
}

export class UserLoginCase {
  private readonly logger: Logger;
  private readonly userRepository: UserRepository;

  constructor(dep: UserLoginCaseDependencies) {
    this.logger = dep.logger;
    this.userRepository = dep.userRepository;
  }

  async execute(payload: UserLoginCasePayload): Promise<User> {
    try {
      const guestUser = GuestUser.newFromRaw({
        email: payload.email,
        password: payload.password,
      });

      const user = await this.userRepository.getUserByEmail(
        guestUser.email.value,
      );

      if (!user) {
        this.logger.error('Invalid email or password');
        throw UserError.userNotFound();
      }

      const passwordIsValid = user.password.validatePassword(
        guestUser.password.value,
        user.salt!,
      );

      if (!passwordIsValid) {
        this.logger.error('Email and Password are required');
        throw AuthError.emailOrPasswordInvalid();
      }

      if (
        user.status.isBlocked() &&
        (!user.verification?.isVerified() ||
          !user.verification.documentProvider())
      ) {
        throw AuthError.accountDisabled();
      }

      if (user.status.isDeleted()) {
        throw AuthError.accountDisabled();
      }

      if (user.role.isRecruiter()) {
        throw AuthError.recruiterRoleInvalidAction();
      }

      return user;
    } catch (error) {
      throw error;
    }
  }
}
