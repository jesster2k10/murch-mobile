import React, {PureComponent} from 'react'
import {ListingItemMedia_listing} from 'generated/ListingItemMedia_listing.graphql'
import {
  FlatList,
  ListRenderItemInfo,
  NativeSyntheticEvent,
  NativeScrollEvent,
  PanResponder,
  PanResponderInstance,
  View,
} from 'react-native'
import styled from 'styled-components/native'
import {ProgressiveImage} from 'components/media'
import {ZoomImage} from 'components/zoom'
import {metrics} from 'theme'
import {DoubleTapLike} from 'components/animation'
import {graphql, createFragmentContainer} from 'react-relay'

interface ListingItemMediaProps {
  listing: ListingItemMedia_listing
  activeIndex: number
  setActiveIndex: (activeIndex: number) => void
  onLike: (liked: boolean) => void
  extraHeight?: number
}

type Attachment = ListingItemMedia_listing['media'][0]

export const LISTING_ITEM_IMAGE_HEIGHT_MULTIPLIER = 0.4
export const HEIGHT =
  metrics.screenHeight * LISTING_ITEM_IMAGE_HEIGHT_MULTIPLIER

class ListingItemMedia extends PureComponent<ListingItemMediaProps> {
  public state = {
    focused: false,
  }

  private panResponder: PanResponderInstance
  private photos: View[] = []

  public constructor(props: ListingItemMediaProps) {
    super(props)
    this.panResponder = this.createPanResponder()
  }

  private get height() {
    const {extraHeight = 0} = this.props
    return HEIGHT + extraHeight
  }

  private keyExtractor = (attachment: Attachment) => String(attachment.position)

  private measureSelectedPhoto = async (forIndex: number) => {
    return new Promise((resolve) => {
      this.photos[forIndex].measureInWindow((x, y, w, h) =>
        resolve({
          x,
          y,
          w,
          h,
        }),
      )
    })
  }

  private createPanResponder = () =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => {
        return true
      },
      onMoveShouldSetPanResponder: () => {
        return true
      },
      onPanResponderStart: async ({nativeEvent: {touches}}) => {
        if (touches.length < 2) {
          return
        }

        const {
          activeIndex,
          listing: {media},
        } = this.props
        const dimensions: any = await this.measureSelectedPhoto(activeIndex)
        const image = media[activeIndex]
        if (dimensions) {
          ZoomImage.show({
            dimensions,
            image: image.url,
            onShow: () =>
              this.setState({
                focused: true,
              }),
            onFinish: () =>
              this.setState({
                focused: false,
              }),
          })
        }
      },
    })

  private onScroll = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const {
      contentOffset: {x: offsetX},
    } = nativeEvent
    const currentPage = Math.floor(offsetX / metrics.screenWidth)
    const {activeIndex} = this.props
    if (activeIndex !== currentPage) {
      const {setActiveIndex} = this.props
      setActiveIndex(currentPage)
    }
  }

  private renderItem = ({item, index}: ListRenderItemInfo<Attachment>) => {
    const {
      listing: {thumbs, liked},
      activeIndex,
      onLike,
    } = this.props
    const {focused} = this.state
    const thumb = thumbs[index]
    const itemFocused = focused && activeIndex === index
    return (
      <ImageContainer
        height={this.height}
        ref={(image: any) => {
          this.photos[index] = image
        }}>
        <DoubleTapLike onLike={onLike} liked={liked}>
          {itemFocused && <BlankImage />}
          {!itemFocused && <Image thumbnailUri={thumb.url} uri={item.url} />}
        </DoubleTapLike>
      </ImageContainer>
    )
  }

  render() {
    const {
      listing: {media},
    } = this.props

    return (
      <FlatList
        data={media}
        keyExtractor={this.keyExtractor}
        renderItem={this.renderItem}
        showsHorizontalScrollIndicator={false}
        onScroll={this.onScroll}
        pagingEnabled
        horizontal
      />
    )
  }
}

const ImageContainer = styled.View<{height: number}>`
  width: ${(props) => props.theme.screenWidth};
  height: ${(props) => props.height};
  flex: 1;
`

const BlankImage = styled.View`
  width: 100%;
  height: 100%;
  background-color: ${(props) => props.theme.backgroundAlt};
  border-bottom-color: ${(props) => props.theme.backgroundContrast};
  border-bottom-width: 0.25px;
`

const Image = styled(ProgressiveImage)`
  width: 100%;
  height: 100%;
`

export default createFragmentContainer(ListingItemMedia, {
  listing: graphql`
    fragment ListingItemMedia_listing on Listing {
      id
      thumbs: media(variant: small) {
        url
        type
        position
      }
      media(variant: large) {
        url
        type
        position
      }
      liked
    }
  `,
})
