import {State} from 'store/reducers'

export default {
  categories: (state: State) => state.sell.categories,
  form: (state: State) => state.sell.form,
}
