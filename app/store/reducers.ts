import {combineReducers} from 'redux'
import {SellReducer} from 'features/sell'
import {CategoriesReducer} from 'features/category'
import {PickersReducer} from 'features/pickers'
import OnBoardingReducer from 'features/onboarding/store/reducer'

const reducers = combineReducers({
  sell: SellReducer,
  categories: CategoriesReducer,
  pickers: PickersReducer,
  onboarding: OnBoardingReducer,
})

export type State = ReturnType<typeof reducers>
export default reducers
