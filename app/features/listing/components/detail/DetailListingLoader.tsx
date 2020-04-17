import React from 'react'
import ContentLoader, {Rect} from 'react-content-loader/native'
import {metrics} from 'theme'
import {LISTING_ITEM_IMAGE_HEIGHT_MULTIPLIER} from 'components/listings/item/ListingItemMedia'
import {useHeaderHeight} from '@react-navigation/stack'
import {useContentLoaderColors} from 'hooks'

const DetailListingLoader = () => {
  const {backgroundColor, foregroundColor} = useContentLoaderColors()
  const headerHeight = useHeaderHeight()
  const width = metrics.screenWidth
  const height = metrics.screenHeight
  const imageHeight =
    height * LISTING_ITEM_IMAGE_HEIGHT_MULTIPLIER + headerHeight

  return (
    <ContentLoader
      width={metrics.screenWidth}
      height={metrics.screenHeight}
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}
      speed={4}>
      <Rect x={0} y={0} width={width} height={imageHeight} />
      <Rect
        x={15}
        y={imageHeight + 15}
        width={width * 0.6}
        height={15}
        rx={5}
        ry={5}
      />
      <Rect
        x={15}
        y={imageHeight + 35}
        width={width * 0.5}
        height={13}
        rx={3}
        ry={3}
      />
      <Rect
        x={width - 50}
        y={imageHeight + 15}
        width={35}
        height={35}
        rx={5}
        ry={5}
      />
      <Rect
        x={15}
        y={imageHeight * 1.15}
        width={width * 0.8}
        height={15}
        rx={5}
        ry={5}
      />
      <Rect
        x={15}
        y={imageHeight * 1.15 + 20}
        width={50}
        height={25}
        rx={5}
        ry={5}
      />
      <Rect
        x={70}
        y={imageHeight * 1.15 + 20}
        width={50}
        height={25}
        rx={5}
        ry={5}
      />
      <Rect
        x={125}
        y={imageHeight * 1.15 + 20}
        width={50}
        height={25}
        rx={5}
        ry={5}
      />
    </ContentLoader>
  )
}

export default DetailListingLoader
