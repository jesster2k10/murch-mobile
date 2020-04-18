import React, {Fragment} from 'react'
import {Circle, Rect} from 'react-content-loader/native'
import {useTheme} from 'styled-components'
import random from 'lodash/random'

interface CartListItemLoaderProps {
  y: number
  itemCount?: number
  count: number
}

export const HEIGHT = 290

const CartListItemLoader = ({
  y,
  itemCount = 2,
  count,
}: CartListItemLoaderProps) => {
  const {screenWidth, containerPadding} = useTheme()
  const avatarSize = 20
  const avatarX = containerPadding + avatarSize
  const avatarY = y + containerPadding + avatarSize
  const topBarEndY = y + containerPadding + 22.5
  const items = []
  let lastY = 150

  for (let i = 0; i < itemCount; i++) {
    const itemHeight = 80
    const itemY = topBarEndY + itemHeight * i + 35
    const itemImageSize = 65
    const titleWidth = screenWidth * random(0.3, 0.5)
    const subtitleWidth = screenWidth * random(0.2, 0.3)
    const priceWidth = screenWidth * random(0.1, 0.2)
    const item = (
      <Fragment key={`item-${i}`}>
        <Rect
          y={itemY}
          width={itemImageSize}
          height={itemImageSize}
          x={containerPadding}
          rx={5}
          ry={5}
        />
        <Rect
          width={titleWidth}
          height={10}
          x={containerPadding + itemImageSize + 15}
          y={itemY}
        />
        <Rect
          width={subtitleWidth}
          height={10}
          x={containerPadding + itemImageSize + 15}
          y={itemY + 16}
        />
        <Rect
          width={priceWidth}
          height={10}
          x={containerPadding + itemImageSize + 15}
          y={itemY + 50}
        />
      </Fragment>
    )
    if (i === itemCount - 1) {
      lastY = itemY + 50
    }
    items.push(item)
  }

  return (
    <>
      {/* Top Bar */}
      <Circle r={avatarSize} x={avatarX} y={avatarY} />
      <Rect
        x={avatarX + avatarSize + 10}
        width={screenWidth * 0.2}
        height={10}
        y={y + containerPadding + 5}
        rx={2}
        ry={2}
      />
      <Rect
        x={avatarX + avatarSize + 10}
        width={screenWidth * 0.1}
        height={9}
        y={topBarEndY}
        rx={2}
        ry={2}
      />
      <Rect
        x={screenWidth * 0.8 - containerPadding}
        y={y + containerPadding + 5}
        width={screenWidth * 0.2}
        height={20}
      />
      <Rect
        x={screenWidth * 0.9 - containerPadding}
        y={y + containerPadding + 30}
        width={screenWidth * 0.1}
        height={10}
      />
      {/* Items */}
      {items}
      {/* Footer */}
      <Rect
        y={lastY + 35}
        x={containerPadding}
        height={30}
        width={screenWidth - containerPadding * 2}
        rx={5}
        ry={5}
      />
      {count > 1 && (
        <Rect
          y={lastY + 80}
          x={0}
          height={1}
          width={screenWidth}
          rx={5}
          ry={5}
        />
      )}
    </>
  )
}

export default CartListItemLoader
