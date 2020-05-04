import {combineReducers, AnyAction} from 'redux'
import {SellReducer} from 'features/sell'
import {PickersReducer} from 'features/pickers'
import OnBoardingReducer from 'features/onboarding/store/reducer'
import {AddressReducer} from 'features/address'
import UiReducer from './ui'
import CategoriesReducer from './categories'

const appReducer = combineReducers({
  sell: SellReducer,
  categories: CategoriesReducer,
  pickers: PickersReducer,
  onboarding: OnBoardingReducer,
  ui: UiReducer,
  address: AddressReducer,
})

const rootReducer = (state: any, action: AnyAction) => {
  return appReducer(state, action)
}

export type State = ReturnType<typeof rootReducer>
export default rootReducer
