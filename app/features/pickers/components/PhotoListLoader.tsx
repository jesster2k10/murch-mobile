import React from 'react'
import ContentLoader, {Rect} from 'react-content-loader/native'
import {metrics} from 'theme'
import {useContentLoaderColors} from 'hooks'

interface PhotoListLoaderProps {
  width?: number
  row?: number
  column?: number
  padding?: number
  borderRadius?: number
}

const PhotoListLoader = ({
  width = metrics.screenWidth,
}: PhotoListLoaderProps) => {
  const {backgroundColor, foregroundColor} = useContentLoaderColors()
  const list = []
  const padding = 2.5
  const column = 4
  const row = 12

  let height

  for (let i = 1; i <= 12; i++) {
    for (let j = 0; j < column; j++) {
      const itemWidth = (width - padding * (column + 1)) / column
      const x = padding + j * (itemWidth + padding)
      const itemHeight = itemWidth - 1
      const height2 = 20
      const height3 = 20
      const y1 = padding + padding * 2 + itemWidth * (i - 1)
      const y2 = y1 + padding + itemHeight
      const y3 = y2 + padding / 2 + height2

      list.push(
        <Rect
          key={`item--row:${i}column:${j}`}
          x={x}
          y={y1}
          width={itemWidth}
          height={itemHeight - 2.5}
        />,
      )

      if (i === row) {
        height = y3 + height3
      }
    }
  }

  return (
    <ContentLoader
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}
      speed={2}>
      {list}
    </ContentLoader>
  )
}

export default PhotoListLoader
