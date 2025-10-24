import { IDontKnowAdditionals } from '../Types';
import { ValidatorProperty } from './ValidatorProperty';

export class ObjectProperty<
  T extends IDontKnowAdditionals,
> extends ValidatorProperty<T> {}
