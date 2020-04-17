import React, {Fragment} from 'react'
import ContentLoader, {Rect} from 'react-content-loader/native'
import {useTheme} from 'styled-components'
import {useContentLoaderColors} from 'hooks'

interface ListingCarouselLoaderProps {
  showHeader?: boolean
  count?: number
}

const ListingCarouselLoader = ({
  showHeader = false,
  count = 2,
}: ListingCarouselLoaderProps) => {
  const {backgroundColor, foregroundColor} = useContentLoaderColors()
  const {screenWidth, containerPadding} = useTheme()
  const width = screenWidth
  const cardSize = width / 2
  const headerHeight = showHeader ? 50 : 30
  const height = cardSize + headerHeight + 100
  const cards = []
  const imageSize = cardSize - 15

  for (let i = 0; i < count; i++) {
    const x = cardSize * i + 10
    const y = imageSize + headerHeight
    let imageX = x
    if (i > 0) imageX -= 5

    cards.push(
      <Fragment key={i}>
        <Rect
          x={imageX}
          y={headerHeight}
          width={imageSize}
          height={imageSize}
          rx={5}
          ry={5}
        />
        <Rect x={imageX} y={y + 10} width={imageSize * 0.5} height={5} />
        {/* <Rect x={imageX} y={y + 25} width={imageSize} height={1} /> */}
        <Rect
          x={imageX}
          y={y + 25}
          width={imageSize}
          height={8}
          rx={2}
          ry={2}
        />
        <Rect
          x={imageX}
          y={y + 40}
          width={imageSize * 0.6}
          height={8}
          rx={2}
          ry={2}
        />
        <Rect
          x={imageX}
          y={y + 60}
          width={imageSize * 0.2}
          height={10}
          rx={2}
          ry={2}
        />
        <Rect
          x={cardSize - 10}
          y={y + 90}
          width={imageSize * 0.2}
          height={10}
          rx={2}
          ry={2}
        />
      </Fragment>,
    )
  }

  return (
    <ContentLoader
      width={screenWidth}
      height={height}
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}
      speed={4}>
      {/* header */}
      {showHeader && (
        <>
          <Rect
            x={containerPadding}
            y={containerPadding + 5}
            width={width * 0.6}
            height={10}
            rx={5}
            ry={5}
          />
          <Rect
            x={width - width * 0.2 - containerPadding}
            y={containerPadding}
            width={width * 0.2}
            height={20}
            rx={5}
            ry={5}
          />
        </>
      )}
      {/* end header */}
      {cards}
    </ContentLoader>
  )
}

export default ListingCarouselLoader
