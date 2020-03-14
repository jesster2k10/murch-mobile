import {Category} from 'features/category/store/actions'

export interface SellForm {
  title: string
  description: string
  price?: number
  compareAtPrice?: number
  tags: string[]
  categories?: Category[]
}

export const initialValues: SellForm = {
  title: '',
  description: '',
  tags: [],
  categories: [],
}
