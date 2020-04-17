import React from 'react'
import ContentLoader, {Circle, Rect} from 'react-content-loader/native'
import {metrics} from 'theme'
import {LISTING_ITEM_IMAGE_HEIGHT_MULTIPLIER} from 'components/listings/item/ListingItemMedia'
import {useContentLoaderColors} from 'hooks'

const FeedListLoader = () => {
  const {backgroundColor, foregroundColor} = useContentLoaderColors()
  const width = metrics.screenWidth
  const height = metrics.screenHeight
  const imageHeight =
    metrics.screenHeight * LISTING_ITEM_IMAGE_HEIGHT_MULTIPLIER
  const spacing = 500

  return (
    <ContentLoader
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}
      width={width}
      height={height}
      speed={2}>
      <>
        <Circle cx="31" cy={30} r="18" />
        <Rect x="58" y={15} rx="2" ry="2" width="140" height="10" />
        <Rect x="58" y={30} rx="2" ry="2" width="140" height="10" />
        <Rect x={width * 0.9} y={15} rx="2" ry="2" width={30} height={30} />
        <Rect x={0} y={60} height={imageHeight} width={width} />
        <Rect
          x={10}
          y={imageHeight + 70}
          height={10}
          width={width * 0.8}
          rx={3}
          ry={3}
        />
        <Rect
          x={10}
          y={imageHeight + 85}
          height={10}
          width={width * 0.6}
          rx={3}
          ry={3}
        />
        <Rect
          x={10}
          y={imageHeight + 100}
          height={10}
          width={width * 0.65}
          rx={3}
          ry={3}
        />
      </>
      <>
        <Circle cx="31" cy={30 + spacing} r="18" />
        <Rect x="58" y={15 + spacing} rx="2" ry="2" width="140" height="10" />
        <Rect x="58" y={30 + spacing} rx="2" ry="2" width="140" height="10" />
        <Rect
          x={width * 0.9}
          y={15 + spacing}
          rx="2"
          ry="2"
          width={30}
          height={30}
        />
        <Rect x={0} y={60 + spacing} height={imageHeight} width={width} />
        <Rect
          x={10}
          y={imageHeight + 70 + spacing}
          height={10}
          width={width * 0.8}
          rx={3}
          ry={3}
        />
        <Rect
          x={10}
          y={imageHeight + 85 + spacing}
          height={10}
          width={width * 0.6}
          rx={3}
          ry={3}
        />
        <Rect
          x={10}
          y={imageHeight + 100 + spacing}
          height={10}
          width={width * 0.65}
          rx={3}
          ry={3}
        />
      </>
    </ContentLoader>
  )
}

export default FeedListLoader
