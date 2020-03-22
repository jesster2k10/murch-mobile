import React from 'react'
import {Form, Button} from 'components'
import styled from 'styled-components/native'
import FastImage from 'react-native-fast-image'
import {EditListing_listing} from 'generated/EditListing_listing.graphql'
import {ListingActions} from 'navigation/actions'

interface EditListingPhotosProps {
  listing: EditListing_listing
}

const EditListingPhotos = ({listing}: EditListingPhotosProps) => {
  const aside = (
    <Button onPress={() => ListingActions.goToEditMedia(listing)}>
      View All
    </Button>
  )

  return (
    <Group
      title="Photos"
      message="Add as many as you can so buyers can see every detail"
      aside={aside}>
      <Grid>
        {listing.media.map(media => (
          <Photo key={media.url} source={{uri: media.url}} />
        ))}
      </Grid>
    </Group>
  )
}

const Group = styled(Form.Group)`
  ${({theme}) => theme.borderTop};
  ${({theme}) => theme.borderBottom};
`

const Grid = styled.View`
  flex-direction: row;
  width: 100%;
  flex-wrap: wrap;
  margin-top: 15px;
  margin-left: 10px;
  margin-bottom: 5px;
`

const Photo = styled(FastImage)`
  height: ${({theme}) => theme.screenWidth * 0.29}px;
  aspect-ratio: 1;
  margin-left: 5px;
  margin-right: 5px;
  margin-bottom: 10px;
  border-radius: 5px;
`

export default EditListingPhotos
