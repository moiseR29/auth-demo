import { CoreConfigManager } from '@core/ConfigManager';

describe('CONFIG MANAGER TEST', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('Test Config env test', () => {
    const secret = 'kmVdPg3X2cManInj6vpP';
    const expired = 5;

    const auth = CoreConfigManager.auth();

    expect(auth.expired).toBe(expired);
    expect(auth.secret).toBe(secret);
  });
});
