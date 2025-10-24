import {
  CreatedAt,
  UpdatedAt,
  DeletedAt,
} from '@shared/core/common/entity/params';
import { DateProperty, Nullable } from '@shared/core/common';

export interface BaseEntityRaw {
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
}

export interface BaseEntityParams {
  createdAt?: Nullable<CreatedAt>;
  updatedAt?: Nullable<UpdatedAt>;
  deletedAt?: Nullable<DeletedAt>;
}

export abstract class BaseEntity {
  private readonly _createdAt: Nullable<CreatedAt>;
  private readonly _updatedAt: Nullable<UpdatedAt>;
  private readonly _deletedAt: Nullable<DeletedAt>;

  constructor(creator: BaseEntityParams) {
    this._createdAt = creator.createdAt || null;
    this._updatedAt = creator.updatedAt || null;
    this._deletedAt = creator.deletedAt || null;
  }

  get createdAt(): Nullable<CreatedAt> {
    return this._createdAt;
  }

  get updatedAt(): Nullable<UpdatedAt> {
    return this._updatedAt;
  }

  get deletedAt(): Nullable<DeletedAt> {
    return this._deletedAt;
  }

  static baseEntityCreator(raw: BaseEntityRaw): BaseEntityParams {
    const creator: BaseEntityParams = {
      createdAt: DateProperty.now(),
      updatedAt: null,
      deletedAt: null,
    };

    const { createdAt, deletedAt, updatedAt } = raw;
    if (createdAt) creator.createdAt = CreatedAt.newFromUTC(createdAt);
    if (updatedAt) creator.updatedAt = UpdatedAt.newFromUTC(updatedAt);
    if (deletedAt) creator.deletedAt = DeletedAt.newFromUTC(deletedAt);

    return creator;
  }
}
