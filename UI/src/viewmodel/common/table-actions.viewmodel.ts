export type ActionHandler<T> = (row: T) => void;

export interface ActionsViewmodel<T> {
  view?: ActionHandler<T>;
  edit?: ActionHandler<T>;
  delete?: ActionHandler<T>;
  download?: ActionHandler<T>;
  [key: string]: ActionHandler<T> | undefined;
};

export interface commonActionsViewmodel<T> {
  row: T;
  actions: ActionsViewmodel<T>;
};
