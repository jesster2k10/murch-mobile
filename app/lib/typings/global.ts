declare interface AuthToken {
  'access-token': string
  client: string
  'token-type': 'Bearer'
  expiry: number
  uid: string
}

declare interface ApiUser {
  id: string
  relay_id: string
  bio?: string
  name?: string
  username: string
}
