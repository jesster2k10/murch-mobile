import {combineReducers} from 'redux'
import {SellReducer} from 'features/sell'
import {CategoriesReducer} from 'features/category'
import {PickersReducer} from 'features/pickers'

const reducers = combineReducers({
  sell: SellReducer,
  categories: CategoriesReducer,
  pickers: PickersReducer,
})

export type State = ReturnType<typeof reducers>
export default reducers
