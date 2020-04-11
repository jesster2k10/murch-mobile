import {AnyAction} from 'redux'

interface UiReducerState {
  loading: Record<string, boolean>
  error: Record<string, string | null | undefined>
}

const initialState: UiReducerState = {
  loading: {},
  error: {},
}

const UiReducer = (state = initialState, action: AnyAction) => {
  const {type, payload} = action
  const matches = /(.*)(Request|Success|Failure)/.exec(type)
  if (!matches) return state

  const [, requestName, requestState] = matches
  const errorMessage = String(
    payload?.message || payload?.error?.message || payload?.error,
  )
  return {
    ...state,
    loading: {
      ...state.loading,
      [requestName]: requestState === 'Request',
    },
    error: {
      ...state.error,
      [requestName]: requestState === 'Failure' ? errorMessage : null,
    },
  }
}

export default UiReducer
