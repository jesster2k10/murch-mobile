import {createAction} from '@reduxjs/toolkit'

export type Destination = 'createListing' | 'personalize'

const clearSelection = createAction<{destination: Destination}>(
  'categories/clear',
)

const select = createAction<{
  destination: Destination
  category: any
}>('categories/select')

const remove = createAction<{
  destination: Destination
  category: any
}>('categories/remove')

export default {
  clearSelection,
  select,
  remove,
  fetch: {
    request: createAction<{level?: number}>('fetchCategoriesRequest'),
    success: createAction<any[]>('fetchCategoriesSuccess'),
    failure: createAction<any>('fetchCategoriesFailure'),
  },
}
