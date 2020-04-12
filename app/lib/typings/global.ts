declare interface AuthToken {
  'access-token': string
  client: string
  'token-type': 'Bearer'
  expiry: number
  uid: string
}

declare interface ApiUser {
  id: number
  relay_id: string
  bio?: string
  name?: string
  username: string
  onboarded?: boolean
  uid: string
  provider: string
}
