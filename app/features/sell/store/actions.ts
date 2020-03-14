import {createAction} from '@reduxjs/toolkit'
import {Category} from '../../category/store/actions'

const setFormValues = createAction('sell/setFormValues')
const discardFormValues = createAction('sell/discardFormValues')
const selectCategory = createAction<Category>('sell/selectCategory')
const removeCategory = createAction<Category>('sell/removeCategory')

export default {
  setFormValues,
  discardFormValues,
  selectCategory,
  removeCategory,
}
