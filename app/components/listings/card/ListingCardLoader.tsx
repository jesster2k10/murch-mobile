import React from 'react'
import {Rect} from 'react-content-loader/native'
import {useTheme} from 'styled-components'

interface ListingCardLoaderProps {
  i: number
  y?: number
  padding?: number
  headerHeight: number
}

const ListingCardLoader = ({
  i,
  headerHeight,
  y = 0,
}: ListingCardLoaderProps) => {
  const {screenWidth} = useTheme()
  const width = screenWidth
  const cardSize = width / 2
  const imageSize = cardSize - 15
  const x = cardSize * i + 10
  const Y = y + imageSize + headerHeight

  let imageX = x
  if (i > 0) imageX -= 5

  return (
    <>
      <Rect
        x={imageX}
        y={headerHeight + y}
        width={imageSize}
        height={imageSize}
        rx={5}
        ry={5}
      />
      <Rect x={imageX} y={Y + 10} width={imageSize * 0.5} height={5} />
      {/* <Rect x={imageX} y={y + 25} width={imageSize} height={1} /> */}
      <Rect x={imageX} y={Y + 25} width={imageSize} height={8} rx={2} ry={2} />
      <Rect
        x={imageX}
        y={Y + 40}
        width={imageSize * 0.6}
        height={8}
        rx={2}
        ry={2}
      />
      <Rect
        x={imageX}
        y={Y + 60}
        width={imageSize * 0.2}
        height={10}
        rx={2}
        ry={2}
      />
      <Rect
        x={cardSize - 10}
        y={Y + 90}
        width={imageSize * 0.2}
        height={10}
        rx={2}
        ry={2}
      />
    </>
  )
}

export default ListingCardLoader
