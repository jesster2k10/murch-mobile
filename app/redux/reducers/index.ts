import {combineReducers} from 'redux'
import {SellReducer} from 'features/sell'
import {PickersReducer} from 'features/pickers'
import {AuthReducer} from 'features/auth'
import OnBoardingReducer from 'features/onboarding/store/reducer'
import {AddressReducer} from 'features/address'
import UiReducer from './ui'
import CategoriesReducer from './categories'

const reducers = combineReducers({
  auth: AuthReducer,
  sell: SellReducer,
  categories: CategoriesReducer,
  pickers: PickersReducer,
  onboarding: OnBoardingReducer,
  ui: UiReducer,
  address: AddressReducer,
})

export type State = ReturnType<typeof reducers>
export default reducers
