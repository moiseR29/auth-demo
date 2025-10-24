/**
 * @deprecated
import mongoStore from 'connect-mongo';
import { Envs } from '@infra/libraries/config';

export class MongoStore {
  static create(): mongoStore {
    //     const { db, url } = Envs.mongo();
    const { expired } = Envs.auth();
    
    return mongoStore.create({
      mongoUrl: '',
      collectionName: 'session',
      dbName: '',
      ttl: Number(expired) * 24 * 60 * 60,
      autoRemove: 'native',
    });
  }
}
*/
