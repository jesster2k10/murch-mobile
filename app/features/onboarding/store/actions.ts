import {createAction} from '@reduxjs/toolkit'
import {OnboardingForm} from '../form/schema'

const setValues = createAction<OnboardingForm>('onboarding/setFormValues')
const setPage = createAction<number>('onboarding/setPage')

export default {
  setValues,
  setPage,
}
