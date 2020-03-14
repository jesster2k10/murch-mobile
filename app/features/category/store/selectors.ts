import {State} from 'store/reducers'
import {Category, Destination} from './actions'

export default {
  isSelected: (category: Category, destination: Destination) => (
    state: State,
  ) => {
    return state.categories.selected[destination]
      ?.map(item => item.id)
      .includes(category.id)
  },
  selected: (destination: Destination) => (state: State) =>
    state.categories.selected[destination],
}
