import {createAction} from '@reduxjs/toolkit'

export type Destination = 'createListing'
export type Category = {
  name: string
  id: string
  parentCategory?: {
    name: string
  }
}

const clearSelection = createAction<{destination: Destination}>(
  'categories/clear',
)

const select = createAction<{
  destination: Destination
  category: Category
}>('categories/select')

const remove = createAction<{
  destination: Destination
  category: Category
}>('categories/remove')

export default {
  clearSelection,
  select,
  remove,
}
