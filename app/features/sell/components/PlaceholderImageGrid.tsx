import React from 'react'
import styled from 'styled-components/native'
import PlaceholderImage from './PlaceholderImage'

const PlaceholderImageGrid = () => {
  return (
    <Grid>
      <PlaceholderImage />
      <PlaceholderImage />
      <PlaceholderImage />
      <PlaceholderImage />
      <PlaceholderImage />
      <PlaceholderImage />
    </Grid>
  )
}

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 15px;
`

export default PlaceholderImageGrid
