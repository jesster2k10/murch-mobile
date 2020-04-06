import {ApiCategory} from 'actions'

export interface SellForm {
  title: string
  description: string
  price?: number
  compareAtPrice?: number
  tags: string[]
  categories?: ApiCategory[]
}

export const initialValues: SellForm = {
  title: '',
  description: '',
  tags: [],
  categories: [],
}
