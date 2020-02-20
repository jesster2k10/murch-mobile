import Emitter from 'tiny-emitter'

export const emitter = new Emitter()

export const events = {
  listingItem: {
    bookmarked: 'ListingItem/Bookmarked',
  },
}
