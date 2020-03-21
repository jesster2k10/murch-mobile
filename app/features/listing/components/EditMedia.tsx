import React from 'react'
import {Container, AddImageGrid} from 'components'
import {graphql, createFragmentContainer} from 'react-relay'
import {EditMedia_listing} from 'generated/EditMedia_listing.graphql'

interface EditMediaProps {
  listing: EditMedia_listing
}

const EditMedia = ({listing}: EditMediaProps) => {
  const mediaUris = listing.media.map(item => item.url)
  return (
    <Container>
      <AddImageGrid uriExtractor={index => mediaUris[index]} />
    </Container>
  )
}

export default createFragmentContainer(EditMedia, {
  listing: graphql`
    fragment EditMedia_listing on Listing {
      id
      media(variant: medium) {
        url
        position
        type
      }
    }
  `,
})
