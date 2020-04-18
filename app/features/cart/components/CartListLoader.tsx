import React from 'react'
import ContentLoader from 'react-content-loader/native'
import {useContentLoaderColors} from 'hooks'
import {useTheme} from 'styled-components'
import CartListItemLoader, {HEIGHT} from './CartListItemLoader'

interface CartListLoaderProps {
  count?: number
}

const CartListLoader = ({count = 3}: CartListLoaderProps) => {
  const {foregroundColor, backgroundColor} = useContentLoaderColors()
  const {screenWidth, screenHeight} = useTheme()
  const carts = []
  for (let i = 0; i < count; i++) {
    const y = HEIGHT * i
    carts.push(<CartListItemLoader count={count} key={`cart-${i}`} y={y} />)
  }

  return (
    <ContentLoader
      width={screenWidth}
      height={screenHeight}
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}>
      {carts}
    </ContentLoader>
  )
}

export default CartListLoader
