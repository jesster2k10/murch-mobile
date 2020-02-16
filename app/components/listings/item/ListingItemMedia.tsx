import React, {PureComponent} from 'react'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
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

interface ListingItemMediaProps {
  listing: ListingItem_listing
  activeIndex: number
  setActiveIndex: (activeIndex: number) => void
}

type Attachment = ListingItem_listing['media'][0]

class ListingItemMedia extends PureComponent<ListingItemMediaProps> {
  public state = {
    focused: false,
  }
  private panResponder: PanResponderInstance
  private photos: View[] = []

  public constructor(props: ListingItemImagesProps) {
    super(props)
    this.panResponder = this.createPanResponder()
  }

  private keyExtractor = (attachment: Attachment) => String(attachment.position)

  private measureSelectedPhoto = async (forIndex: number) => {
    return new Promise(resolve => {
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
      listing: {thumbs},
      activeIndex,
    } = this.props
    const {focused} = this.state
    const thumb = thumbs[index]
    const itemFocused = focused && activeIndex === index
    return (
      <ImageContainer
        ref={(image: any) => {
          this.photos[index] = image
        }}
        {...this.panResponder.panHandlers}>
        {itemFocused && <BlankImage />}
        {!itemFocused && <Image thumbnailUri={thumb.url} uri={item.url} />}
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

const ImageContainer = styled.View`
  width: ${props => props.theme.screenWidth};
  height: ${props => props.theme.screenHeight * 0.4};
  flex: 1;
`

const BlankImage = styled.View`
  width: 100%;
  height: 100%;
  background-color: ${props => props.theme.backgroundAlt};
  border-bottom-color: ${props => props.theme.backgroundContrast};
  border-bottom-width: 0.25px;
`

const Image = styled(ProgressiveImage)`
  width: 100%;
  height: 100%;
`

export default ListingItemMedia
