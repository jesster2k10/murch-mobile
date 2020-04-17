import React from 'react'
import ContentLoader, {Rect} from 'react-content-loader/native'
import {metrics} from 'theme'
import {useContentLoaderColors} from 'hooks'

const CategoryListLoader = () => {
  const {backgroundColor, foregroundColor} = useContentLoaderColors()
  const itemWidth = metrics.screenWidth / 2 - 13
  const itemHeight = itemWidth * 0.2
  return (
    <ContentLoader
      width={metrics.screenWidth}
      height={metrics.screenHeight}
      foregroundColor={foregroundColor}
      backgroundColor={backgroundColor}
      speed={2}>
      <Rect x={10} y={10} rx={5} ry={5} width={itemWidth} height={itemHeight} />
      <Rect
        x={itemWidth + 15}
        y={10}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
      <Rect
        x={10}
        y={itemHeight + 15}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
      <Rect
        x={itemWidth + 15}
        y={itemHeight + 15}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
      <Rect
        x={10}
        y={2 * itemHeight + 20}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
      <Rect
        x={itemWidth + 15}
        y={2 * itemHeight + 20}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
      <Rect
        x={10}
        y={3 * itemHeight + 25}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
      <Rect
        x={itemWidth + 15}
        y={3 * itemHeight + 25}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
      <Rect
        x={10}
        y={4 * itemHeight + 30}
        rx={5}
        ry={5}
        width={itemWidth}
        height={itemHeight}
      />
    </ContentLoader>
  )
}

export default CategoryListLoader
