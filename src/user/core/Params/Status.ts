import { HTTP_STATUS, NumberProperty, A_Error } from '@shared/core/common';

class UserStatusNotAllowed extends A_Error {
  constructor(status: number) {
    super(
      `${status} not allowed`,
      'USER_STATUS_NOT_ALLOWED',
      HTTP_STATUS.BAD_REQUEST,
    );
  }
}

export enum USER_STATUS {
  UNINTERESTED = -1,
  PENDING = 0,
  BOOKED_MEETING = 0.1,
  ACTIVE = 1,
  BLOCKED = 2,
  DELETED = 4,
  ON_SITE_TRAINING = 5.075,
  VIDEO_ONBOARDING_IN_PROGRESS = 5.125,
  QUIZ_IN_PROGRESS = 5.25,
  PRE_ACCESS = 5.5,
  WAITING_FOR_REVIEW = 6,
}

export class Status extends NumberProperty {
  constructor(status: number) {
    super(status);
    this.isValid();
  }

  private isValid(): void {
    const hasIncludes = [
      USER_STATUS.UNINTERESTED,
      USER_STATUS.PENDING,
      USER_STATUS.BOOKED_MEETING,
      USER_STATUS.ACTIVE,
      USER_STATUS.BLOCKED,
      USER_STATUS.DELETED,
      USER_STATUS.ON_SITE_TRAINING,
      USER_STATUS.VIDEO_ONBOARDING_IN_PROGRESS,
      USER_STATUS.QUIZ_IN_PROGRESS,
      USER_STATUS.PRE_ACCESS,
      USER_STATUS.WAITING_FOR_REVIEW,
    ].includes(this.value);

    if (!hasIncludes) {
      throw new UserStatusNotAllowed(this.value);
    }
  }

  isBlocked(): boolean {
    return this.value === USER_STATUS.BLOCKED;
  }

  isNotActive(): boolean {
    return this.value !== USER_STATUS.ACTIVE;
  }

  isDeleted(): boolean {
    return this.value === USER_STATUS.DELETED;
  }
}
