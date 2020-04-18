import React from 'react'
import ContentLoader from 'react-content-loader/native'
import {useTheme} from 'styled-components'
import {useContentLoaderColors} from 'hooks'
import ListingCardLoader from '../card/ListingCardLoader'

interface ListingGridLoaderProps {
  display?: 'card' | 'image'
  rows?: number
  cols?: number
}

const ListingGridLoader = ({rows = 4, cols = 2}: ListingGridLoaderProps) => {
  const {backgroundColor, foregroundColor} = useContentLoaderColors()
  const {screenWidth, containerPadding} = useTheme()
  const width = screenWidth
  const cardSize = width / 2
  const height = (cardSize + 100) * rows
  const cards = []

  for (let r = 0; r < rows; r++) {
    let y = cardSize * 1.5 * r
    if (r === 0) y += containerPadding
    for (let c = 0; c < cols; c++) {
      cards.push(
        <ListingCardLoader
          key={`row-${r}--col-${c}`}
          i={c}
          y={y}
          headerHeight={0}
        />,
      )
    }
  }

  return (
    <ContentLoader
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}
      width={screenWidth}
      height={height}
      speed={4}>
      {cards}
    </ContentLoader>
  )
}

export default ListingGridLoader
