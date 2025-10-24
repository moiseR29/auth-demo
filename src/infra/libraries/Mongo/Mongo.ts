/**
import {
  MongoClient,
  Db as MongoDb,
  Collection as MongoCollection,
} from 'mongodb';
import { Envs } from '@infra/libraries/config';
import { Logger } from '@shared/core/common';
import { MongoError } from './Error';

export class Mongo {
  private readonly logger: Logger;
  private mongoClient: MongoClient;
  private database: MongoDb;
  private collection: MongoCollection;

  constructor(logger: Logger) {
    try {
      const credentials = Envs.mongo();

      const { collection, db, url } = credentials;
      this.logger = logger;
      this.mongoClient = new MongoClient(url);
      logger.info(`Setting Mongo database`);
      this.database = this.mongoClient.db(db);
      logger.info(`Setting Mongo collection`);
      this.collection = this.database.collection(collection);
    } catch (error) {
      throw new MongoError(error.message);
    }
  }

  getDb(): MongoDb {
    return this.database;
  }

  getCollection(): MongoCollection {
    if (!this.collection) {
      this.logger.error(`MongoDB is not configured, Please configure it`);
      throw new MongoError(`MongoDB is not configured, Please configure it`);
    }
    return this.collection;
  }
}
*/
