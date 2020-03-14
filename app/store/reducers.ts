import {combineReducers} from 'redux'
import {SellReducer} from 'features/sell'
import {CategoriesReducer} from 'features/category'

const reducers = combineReducers({
  sell: SellReducer,
  categories: CategoriesReducer,
})

export type State = ReturnType<typeof reducers>
export default reducers
