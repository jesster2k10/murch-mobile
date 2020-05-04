import {combineReducers, AnyAction} from 'redux'
import {SellReducer} from 'features/sell'
import {PickersReducer} from 'features/pickers'
import {AuthReducer, AuthActions} from 'features/auth'
import OnBoardingReducer from 'features/onboarding/store/reducer'
import {AddressReducer} from 'features/address'
import UiReducer from './ui'
import CategoriesReducer from './categories'

const appReducer = combineReducers({
  auth: AuthReducer,
  sell: SellReducer,
  categories: CategoriesReducer,
  pickers: PickersReducer,
  onboarding: OnBoardingReducer,
  ui: UiReducer,
  address: AddressReducer,
})

const rootReducer = (state: any, action: AnyAction) => {
  let newState = state
  if (
    action.type === AuthActions.logout.success.type ||
    action.type === AuthActions.logout.failure.type
  ) {
    newState = undefined
  }
  return appReducer(newState, action)
}

export type State = ReturnType<typeof rootReducer>
export default rootReducer
