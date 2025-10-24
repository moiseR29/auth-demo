import { Logger } from '@shared/core/common';
import { UserRepository, User, UserId, UserError } from '@user/core';

export interface GetUserCaseDependencies {
  logger: Logger;
  userRepository: UserRepository;
}

export interface GetUserCasePayload {
  id: number;
}

export class GetUserCase {
  private readonly logger: Logger;
  private readonly userRepository: UserRepository;

  constructor(dep: GetUserCaseDependencies) {
    this.logger = dep.logger;
    this.userRepository = dep.userRepository;
  }

  async execute(payload: GetUserCasePayload): Promise<User> {
    try {
      const userId = new UserId(payload.id);

      const userExists = await this.userRepository.getUserById(userId.value);

      if (!userExists) {
        this.logger.error('User not found');
        throw UserError.userNotFound();
      }

      return userExists;
    } catch (error) {
      throw error;
    }
  }
}
