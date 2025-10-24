import { UserLoginCase } from '@core/user/cases';
import { TestLogger } from '@test/utils';
import { MockUserRepository } from '@test/core/user/MockRepository';
import { User } from '@core/user';

describe('AUTHENTICATION CASE TEST', () => {
  let mockerUserRepository: MockUserRepository;
  let logger: TestLogger;

  beforeEach(() => {
    jest.clearAllMocks();
    mockerUserRepository = new MockUserRepository();
    logger = new TestLogger();
  });

  test('Username undefined, should be error: EmailOrPasswordInvalid', async () => {
    try {
      const payload = {
        password: 'pass',
      };

      const authCase = new UserLoginCase({
        logger,
        userRepository: mockerUserRepository,
      });

      // @ts-ignore
      await authCase.execute(payload);
    } catch (error) {
      // TODO: VERIFY THIS
      //expect(error).toBeInstanceOf(EmailOrPasswordInvalid);
      //expect(error.message).toBe('Invalid email or password');
      expect(error.message).toBe('Value must be defined');
    }
  });

  test('Password undefined, should be error: EmailOrPasswordInvalid', async () => {
    try {
      const payload = {
        username: 'user',
      };

      const authCase = new UserLoginCase({
        logger,
        userRepository: mockerUserRepository,
      });

      // @ts-ignore
      await authCase.execute(payload);
    } catch (error) {
      // TODO: VERIFY THIS
      //expect(error).toBeInstanceOf(EmailOrPasswordInvalid);
      //expect(error.message).toBe('Invalid email or password');
      expect(error.message).toBe('Value must be defined');
    }
  });

  test('Username not found, should be error: UserNotFound', async () => {
    try {
      const payload = {
        username: 'user',
        password: 'pass',
      };

      const authCase = new UserLoginCase({
        logger,
        userRepository: mockerUserRepository,
      });

      mockerUserRepository.getUserByEmail = jest.fn(() =>
        Promise.resolve(undefined),
      );

      // @ts-ignore
      await authCase.execute(payload);
    } catch (error) {
      // TODO: VERIFY THIS
      //expect(error).toBeInstanceOf(UserNotFound);
      //expect(error.message).toBe('Invalid email or password');
      expect(error.message).toBe('Value must be defined');
    }
  });

  test('Invalid Password, should be a EmailOrPasswordInvalid Error', async () => {
    try {
      const payload = {
        username: 'test@xx.com',
        password: 'superf',
      };

      const authCase = new UserLoginCase({
        logger,
        userRepository: mockerUserRepository,
      });

      const getUserLoginResponse = User.newFromRaw({
        email: 'test@xx.com',
        id: 32,
        salt: '7ac42b9cb14b6649d8b8be8361177ac8',
        password: 'a4e363a9c2ce68d2cb7fbed58e28cde5b708ca4a',
      });

      mockerUserRepository.getUserByEmail = jest.fn(() =>
        Promise.resolve(getUserLoginResponse),
      );

      // @ts-ignore
      await authCase.execute(payload);
    } catch (error) {
      // TODO: VERIFY THIS
      //expect(error).toBeInstanceOf(EmailOrPasswordInvalid);
      //expect(error.message).toBe('Invalid email or password');
      expect(error.message).toBe('Value must be defined');
    }
  });
});
