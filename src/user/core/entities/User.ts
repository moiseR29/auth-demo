import {
  BaseEntity,
  BaseEntityRaw,
  BaseEntityParams,
  Optional,
} from '@shared/core/common';
import {
  Email,
  Password,
  Salt,
  UserId,
  Role,
  Status,
  Verification,
  CityId,
  ClientId,
} from '@user/core';

export interface UserRaw extends BaseEntityRaw {
  id: number;
  email: string;
  password: string;
  salt?: string;
  role: string;
  status: number;
  cityId?: number;
  clientId?: number;
  verification?: {
    documents: boolean;
    verified: boolean;
  };
}

export interface UserJson {
  id: number;
  email: string;
  role: string;
}

export interface UserTokenData {
  id: number;
  email: string;
  role: string;
  locked_city: number | null;
  locked_client: number | null;
}

export interface UserParams extends BaseEntityParams {
  id: UserId;
  email: Email;
  password: Password;
  salt?: Salt;
  role: Role;
  status: Status;
  verification?: Verification;
  cityId?: CityId;
  clientId?: ClientId;
}

export class User extends BaseEntity {
  private readonly _id: UserId;
  private readonly _email: Email;
  private _password: Password;
  private _salt: Optional<Salt>;
  private _role: Role;
  private _status: Status;
  private _cityId: Optional<CityId>;
  private _clientId: Optional<ClientId>;
  private _verification: Optional<Verification>;

  constructor(userParam: UserParams) {
    super(userParam);
    this._id = userParam.id;
    this._email = userParam.email;
    this._password = userParam.password;
    this._salt = userParam.salt;
    this._role = userParam.role;
    this._status = userParam.status;
    this._verification = userParam.verification;
    this._cityId = userParam.cityId;
  }

  get id(): UserId {
    return this._id;
  }

  get email(): Email {
    return this._email;
  }

  get password(): Password {
    return this._password;
  }

  get salt(): Optional<Salt> {
    return this._salt;
  }

  get role(): Role {
    return this._role;
  }

  get status(): Status {
    return this._status;
  }

  get cityId(): Optional<CityId> {
    return this._cityId;
  }

  get clientId(): Optional<ClientId> {
    return this._clientId;
  }

  get verification(): Optional<Verification> {
    return this._verification;
  }

  toJson(): UserJson {
    return {
      id: this.id.value,
      email: this.email.value,
      role: this.role.value,
    };
  }

  toTokenData(): UserTokenData {
    return {
      id: this.id.value,
      email: this.email.value,
      role: this.role.value,
      locked_city:
        this.role.isCityManager() || this.role.isSpy()
          ? this.cityId?.value || null
          : null,
      locked_client: this.role.isClient() ? this.clientId?.value || null : null,
    };
  }

  static newFromRaw(userRaw: UserRaw): User {
    const user: UserParams = {
      ...BaseEntity.baseEntityCreator(userRaw),
      id: new UserId(userRaw.id),
      email: new Email(userRaw.email),
      password: new Password(userRaw.password),
      salt: userRaw.salt ? new Salt(userRaw.salt) : Salt.default(),
      role: new Role(userRaw.role),
      status: new Status(userRaw.status),
      cityId: userRaw.cityId ? new CityId(userRaw.cityId) : undefined,
      clientId: userRaw.clientId ? new ClientId(userRaw.clientId) : undefined,
      verification: userRaw.verification
        ? new Verification(userRaw.verification)
        : undefined,
    };

    return new User(user);
  }

  static new(user: UserParams): User {
    return new User(user);
  }
}
