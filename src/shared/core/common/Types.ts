export type IDontKnow = any;

export interface IDontKnowAdditionals {
  [key: string]: IDontKnow;
}

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
