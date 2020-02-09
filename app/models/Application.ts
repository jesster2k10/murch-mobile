import {Model, JSORMBase} from 'jsorm'
import {KeyCase} from 'jsorm/lib-esm/model'

@Model()
export default class ApplicationRecord extends JSORMBase {
  static baseUrl = 'http://localhost:3000'
  static apiNamespace = '/api/v1'
  static keyCase: KeyCase = {
    server: 'dash',
    client: 'camel',
  }
}
