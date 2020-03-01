import React from 'react'
import {TouchableOpacity, Platform} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {LineItem_lineItem} from 'generated/LineItem_lineItem.graphql'
import {CartListItem_cart} from 'generated/CartListItem_cart.graphql'
import styled from 'styled-components/native'
import {ProgressiveImage, Small, HStack} from 'components'
import {formatMoney} from 'utils/money'
import LinearGradient from 'react-native-linear-gradient'
import ActionSheet from 'react-native-action-sheet'
// @ts-ignore
import {useTheme} from 'styled-components'
import {ListingActions} from 'navigation/actions'

interface LineItemProps {
  lineItem: LineItem_lineItem
  cart: CartListItem_cart
}

const LineItem = ({lineItem, cart}: LineItemProps) => {
  const [media] = lineItem?.variant?.listing?.media
  const [thumbnail] = lineItem?.variant?.listing?.thumbnails || []
  const {headings} = useTheme()
  const onPress = () => {
    const options = ['View Item', 'Remove Item']
    ActionSheet.showActionSheetWithOptions(
      {
        options: Platform.OS === 'ios' ? [...options, 'Cancel'] : options,
        cancelButtonIndex: 2,
        tintColor: headings,
      },
      index => {
        switch (index) {
          case 0:
            ListingActions.pushToListing(lineItem.variant.listing)
          case 1:
            break
        }
      },
    )
  }

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <Container>
        <ImageContainer>
          <ImageOverlay
            colors={['transparent', 'transparent', 'rgba(0, 0, 0, 0.8)']}
            locations={[0, 0.6, 1]}>
            <Details>
              <Price>
                {formatMoney(lineItem.variant.price, cart.currency)}
              </Price>
              <Options>x{lineItem.quantity}</Options>
            </Details>
          </ImageOverlay>
          <Image uri={media?.url} thumbnailUri={thumbnail?.url} />
        </ImageContainer>
      </Container>
    </TouchableOpacity>
  )
}

const Container = styled.View`
  width: 150px;
  margin-right: 5px;
  border-radius: 5px;
  margin-left: 5px;
`

const ImageContainer = styled.View`
  height: 170px;
  width: 100%;
  border-radius: 5px;
`

const ImageOverlay = styled(LinearGradient)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  z-index: 10;
  border-radius: 5px;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
  padding: 0 10px 10px 10px;
`

const Image = styled(ProgressiveImage)`
  height: 100%;
  width: 100%;
  border-radius: 5px;
`

const Price = styled(Small)`
  font-family: ${({theme}) => theme.fonts.medium};
  color: white;
`

const Options = styled(Price)``
const Details = styled.View`
  flex: 1;
  justify-content: space-between;
  flex-direction: row;
`

export default createFragmentContainer(LineItem, {
  lineItem: graphql`
    fragment LineItem_lineItem on LineItem {
      id
      linePrice
      quantity
      variant {
        title
        inventory
        formattedOptions
        price
        listing {
          id
          media(variant: large) {
            url
          }
          thumbnails: media(variant: small) {
            url
          }
        }
      }
    }
  `,
})
