import {AxiosInstance} from 'axios'
import {observable, action, runInAction} from 'mobx'

class CategoriesStore {
  @observable categories: ApiCategory[]
  @observable state: ObservableState = 'idle'
  @observable error: Maybe<ApiError>

  constructor(protected readonly store: AxiosInstance) {}

  @action async fetchCategories({level = 1}) {
    this.state = 'pending'

    try {
      const {categories} = await this.store.get('/categories', {
        params: {level},
      })
      runInAction(() => {
        this.categories = categories
        this.state = 'success'
      })
    } catch (error) {
      runInAction(() => {
        this.state = 'error'
        this.error = error
      })
    }
  }
}

export default CategoriesStore
