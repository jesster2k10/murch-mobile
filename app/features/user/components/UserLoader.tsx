import React from 'react'
import ContentLoader, {Rect, Circle} from 'react-content-loader/native'
import {useContentLoaderColors} from 'hooks'
import {useTheme} from 'styled-components'
import ListingCardLoader from 'components/listings/card/ListingCardLoader'

const UserLoader = () => {
  const {screenWidth, screenHeight, containerPadding} = useTheme()
  const {backgroundColor, foregroundColor} = useContentLoaderColors()
  const padding = containerPadding
  const avatarSize = 30
  const avatarPos = padding + avatarSize
  const usernameY = avatarPos + avatarSize + 10
  const bioY = usernameY + 20
  const statWidth = 35
  const statMessageWidth = statWidth * 2
  const statY = padding + 12.5
  const statX = screenWidth - padding - statWidth - statMessageWidth / 2
  const statMessageX = statX - statWidth / 2
  const statMessageHeight = 7
  const headerEndY = bioY + 35
  const listings = []
  const rows = 2
  const cols = 2

  for (let r = 0; r < rows; r++) {
    let y = headerEndY + 350 * r
    if (r === 0) y += 50
    for (let c = 0; c < cols; c++) {
      listings.push(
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
      width={screenWidth}
      height={screenHeight}
      backgroundColor={backgroundColor}
      foregroundColor={foregroundColor}
      speed={4}>
      <>
        {/* Header */}
        <Circle x={avatarPos} y={avatarPos} r={avatarSize} />
        <Rect x={padding} y={usernameY} width={screenWidth * 0.3} height={10} />
        <Rect
          x={padding}
          y={bioY}
          width={screenWidth * 0.7}
          height={8}
          rx={4}
          ry={5}
        />
        <Rect
          x={padding}
          y={bioY + 15}
          width={screenWidth * 0.5}
          height={8}
          rx={4}
          ry={4}
        />
        <Rect
          x={padding}
          y={headerEndY}
          width={screenWidth - padding * 2}
          height={25}
          rx={4}
          ry={4}
        />
        {/* Stats */}
        <Rect x={statX} y={statY} width={statWidth} height={10} />
        <Rect
          x={statMessageX}
          y={statY + 18}
          width={statMessageWidth}
          height={statMessageHeight}
        />
        <Rect
          x={statX - statMessageWidth - 30}
          y={statY}
          width={statWidth}
          height={10}
        />
        <Rect
          x={statMessageX - statMessageWidth - 30}
          y={statY + 18}
          width={statMessageWidth}
          height={statMessageHeight}
        />
        <Rect
          x={statX - statMessageWidth * 2 - 60}
          y={statY}
          width={statWidth}
          height={10}
        />
        <Rect
          x={statMessageX - statMessageWidth * 2 - 60}
          y={statY + 18}
          width={statMessageWidth}
          height={statMessageHeight}
        />
      </>
      {/* Tab Bar */}
      {/* <Rect
        x={padding + 35}
        y={headerEndY + 50}
        width={20}
        height={20}
        rx={5}
        ry={5}
      />
      <Rect
        x={screenWidth / 2 - 10}
        y={headerEndY + 50}
        width={20}
        height={20}
        rx={5}
        ry={5}
      />
      <Rect
        x={screenWidth - padding - 60}
        y={headerEndY + 50}
        width={20}
        height={20}
        rx={5}
        ry={5}
      />
      <Rect x={0} y={headerEndY + 80} width={screenWidth / 3} height={2} /> */}
      {/* Listings */}
      {listings}
    </ContentLoader>
  )
}

export default UserLoader
