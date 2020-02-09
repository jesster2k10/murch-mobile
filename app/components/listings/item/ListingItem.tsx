import {createFragmentContainer, graphql} from 'react-relay'
import {Listing} from 'types'

interface ListingItemProps {
  listing: Listing
}

const ListingItem = (props: ListingItemProps) => {
  console.log(props)
  return null
}

export default createFragmentContainer(ListingItem, {
  listing: graphql`
    fragment ListingItem_listing on Listing {
      id
      title
      description
    }
  `,
})
