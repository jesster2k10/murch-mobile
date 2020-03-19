import {State} from 'store/reducers'
import {initialValues} from '../form/schema'

export default {
  form: (state: State) => state.onboarding.form.values || initialValues,
  page: (state: State) => state.onboarding.form.page,
}
