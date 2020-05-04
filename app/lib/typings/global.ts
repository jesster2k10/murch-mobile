interface ApiNode {
  id: string
  nodeId: string
}

declare type Maybe<T> = T | null | undefined

declare interface AuthToken {
  accessToken: string
  refreshToken: string
}

declare type ApiUser = ApiNode & {
  bio: string
  birthday?: Date
  email: string
  firstName: string
  lastName: string
  name: string
  username: string
  onboarded?: boolean
}

declare type ApiOption = ApiNode & {
  display_name: string
  name: string
  slug: string
}

declare type ApiError = {
  code: string
  message: string
  status: number
  detail?: Record<string, any>
  extensions?: Record<string, any>
  validation?: {
    messages: string[]
    errors: Record<string, string[]>
  }
}

declare type ApiCategory = {
  handle: string
  iconName: string
  iconType: string
  name: string
  parentCategoryId: Maybe<string>
  subcategories: ApiCategory[]
}

declare type SocialProvider = 'facebook' | 'google'
declare type ObservableState =
  | 'idle'
  | 'pending'
  | 'success'
  | 'error'
  | 'cancelled'
