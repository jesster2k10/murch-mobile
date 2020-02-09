export enum States {
  LOADING,
  ERROR,
  SUCCESS,
  NORMAL,
}

export type StateUpdate = {
  data?: any
  error?: string
}
