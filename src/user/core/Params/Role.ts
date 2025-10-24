import { HTTP_STATUS, StringProperty } from '@shared/core/common';
import { A_Error } from '@shared/core/common';

class UserRolNotAllowed extends A_Error {
  constructor(status: string) {
    super(
      `${status} not allowed`,
      'USER_ROL_NOT_ALLOWED',
      HTTP_STATUS.BAD_REQUEST,
    );
  }
}

export enum USER_ROLE {
  ROLE_ADMIN = 'ADMIN',
  ROLE_CITY_MANAGER = 'CITY_MANAGER',
  ROLE_CLIENT_ADMIN = 'CLIENT_ADMIN',
  ROLE_CLIENT = 'ROLE_CLIENT',
  ROLE_DISTRIBUTOR = 'DISTRIBUTOR',
  ROLE_SPY = 'ROLE_SPY',
  RECRUITER = 'RECRUITER',
  ROLE_EMPLOYEE = 'EMPLOYEE',
}

export class Role extends StringProperty {
  constructor(role: string) {
    super(role);
    this.isValid();
  }

  isClient(): boolean {
    return [USER_ROLE.ROLE_CLIENT_ADMIN, USER_ROLE.ROLE_CLIENT].includes(
      // @ts-ignore
      this.value,
    );
  }

  isCityManager(): boolean {
    return this._value === USER_ROLE.ROLE_CITY_MANAGER;
  }

  isSpy(): boolean {
    return this._value === USER_ROLE.ROLE_SPY;
  }

  isRecruiter(): boolean {
    return this.value === USER_ROLE.RECRUITER;
  }

  isDistributor(): boolean {
    return this.value === USER_ROLE.ROLE_DISTRIBUTOR;
  }

  private isValid(): void {
    const hasIncludes = [
      USER_ROLE.ROLE_ADMIN,
      USER_ROLE.ROLE_CITY_MANAGER,
      USER_ROLE.ROLE_CLIENT_ADMIN,
      USER_ROLE.ROLE_CLIENT,
      USER_ROLE.ROLE_DISTRIBUTOR,
      USER_ROLE.ROLE_SPY,
      USER_ROLE.RECRUITER,
      USER_ROLE.ROLE_EMPLOYEE,
      // @ts-ignore
    ].includes(this.value.toUpperCase());

    if (!hasIncludes) {
      throw new UserRolNotAllowed(this.value);
    }
  }
}
