interface ApiNode {
  id: number
  relay_id: string
  created_at: Date
  updated_at: Date
  object: string
}

declare interface AuthToken {
  'access-token': string
  client: string
  'token-type': 'Bearer'
  expiry: number
  uid: string
}

declare type ApiUser = ApiNode & {
  id: number
  relay_id: string
  bio?: string
  name?: string
  username: string
  onboarded?: boolean
  uid: string
  provider: string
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

declare type SocialProvider = 'facebook' | 'google'
declare type ObservableState =
  | 'idle'
  | 'pending'
  | 'success'
  | 'error'
  | 'cancelled'
