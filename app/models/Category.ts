import {Model, Attr, HasOne, HasMany} from 'jsorm'
import ApplicationRecord from './Application'

@Model()
export class Category extends ApplicationRecord {
  static jsonapiType = 'categories'

  @Attr() name: string
  @Attr() handle: string
  @Attr() sizingRequired: string

  @HasOne() parentCategory: Category
  @HasMany() subcategories: Category
}
