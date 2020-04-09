import {navigate, push} from 'navigation/service'
import {routes} from 'navigation/routes'

const goToListing = (listing: any) => {
  navigate(routes.main.listing, {
    screen: routes.listing.detail,
    params: {
      listing,
      listingId: listing.id || listing.__id,
    },
  })
}

const pushToListing = (listing: any) => {
  push(routes.main.listing, {
    screen: routes.listing.detail,
    params: {
      listing,
      listingId: listing.id || listing.__id,
    },
  })
}

const goToListingComments = (listing: any) => {
  navigate(routes.main.listing, {
    screen: routes.listing.comments,
    params: {
      listing,
      listingId: listing.id,
    },
  })
}

const goToListingLikes = (listing: any) => {
  navigate(routes.main.listing, {
    screen: routes.listing.likes,
    params: {
      listing,
      listingId: listing.id,
    },
  })
}

const pushToExplorePage = (category: any) => {
  push(routes.main.listing, {
    screen: routes.listing.explorePage,
    params: {
      category,
      categoryId: category?.id,
    },
  })
}

const goToPurchase = (listing: any) => {
  navigate(routes.modals.purchase, {
    params: {
      listing,
      listingId: listing?.id || listing?.__id,
    },
  })
}

const goToEdit = (listing: any) => {
  push(routes.main.listing, {
    screen: routes.listing.edit,
    params: {
      listing,
      listingId: listing?.id || listing?.__id,
    },
  })
}

const goToEditVariant = (variant: any) => {
  push(routes.main.listing, {
    screen: routes.listing.editVariant,
    params: {
      variant,
      variantId: variant?.id || variant?.__id,
    },
  })
}

const goToEditMedia = (listing: any) => {
  push(routes.main.listing, {
    screen: routes.listing.editMedia,
    params: {
      listing,
      listingId: listing?.id || listing?.__id,
    },
  })
}

const goToCreateVariation = () => {
  navigate(routes.modals.createVariation, {})
}

const goToCreateOffer = (listing: any) => {
  navigate(routes.modals.createOffer, {
    params: {
      listing,
      listingId: listing?.id || listing?.__id
    }
  })
}

const goToCategory = (category: any) => {
  navigate(routes.main.listing, {
    screen: routes.listing.category,
    params: {
      category,
      categoryId: category?.id || category?.__id
    }
  })
}

const pushToCategory = (category: any) => {
  push(routes.main.listing, {
    screen: routes.listing.category,
    params: {
      category,
      categoryId: category?.id || category?.__id
    }
  })
}

const pushToSimilarListings = (listing: any) => {
  push(routes.main.listing, {
    screen: routes.listing.similar,
    params: {
      listing,
      listingId: listing?.id || listing?.__id
    }
  })
}

const pushToShopListings = (shop: any) => {
  push(routes.main.listing, {
    screen: routes.listing.shop,
    params: {
      shop,
      shopId: shop?.id || shop?.__id
    }
  })
}

export default {
  goToListing,
  goToListingComments,
  goToListingLikes,
  pushToExplorePage,
  pushToListing,
  goToPurchase,
  goToEdit,
  goToEditVariant,
  goToEditMedia,
  goToCreateVariation,
  goToCreateOffer,
  goToCategory,
  pushToCategory,
  pushToSimilarListings,
  pushToShopListings
}
