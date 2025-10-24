/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { User, UserRepository } from '@core/user';

export class MockUserRepository implements UserRepository {
  getUser(email: string): Promise<User | undefined> {
    throw new Error('Method not implemented.');
  }
}
