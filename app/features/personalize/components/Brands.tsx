import React from 'react'
import {graphql, createRefetchContainer, RelayRefetchProp} from 'react-relay'
import {Brands_brands} from 'generated/Brands_brands.graphql'
import BubbleSelect, {Bubble} from 'react-native-bubble-select'
import {metrics, fontFamilies} from 'theme'
import {Container, Body} from 'components'
import styled from 'styled-components/native'

interface BrandsProps {
  brands: Brands_brands
  relay: RelayRefetchProp
}

const Brands = ({brands}: BrandsProps) => {
  const nodes = brands.nodes || []
  return (
    <Container>
      <Header>
        <Title>Choose three or more favorites</Title>
        <Message>Tap on the brands you like</Message>
      </Header>
      <BubbleSelect
        width={metrics.screenWidth}
        height={metrics.screenHeight}
        fontName={fontFamilies.medium}
        color="white"
        borderColor="black"
        borderWidth={1}
        fontColor="black"
        selectedColor="black"
        selectedFontColor="white"
        fontSize={15}>
        {nodes.map(node => (
          <Bubble key={node!.id} id={node!.id} text={node!.name} />
        ))}
      </BubbleSelect>
    </Container>
  )
}

const Header = styled.View`
  width: 100%;
  flex-direction: column;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: 25px;
`

const Title = styled(Body)`
  font-size: ${({theme}) => theme.rfs(18)}px;
  text-align: center;
  margin-bottom: 10px;
`

const Message = styled(Body)`
  text-align: center;
`

export default createRefetchContainer(
  Brands,
  {
    brands: graphql`
      fragment Brands_brands on BrandConnection {
        nodes {
          id
          name
        }
      }
    `,
  },
  graphql`
    query BrandsRefetchQuery {
      brands(query: "*", random: true) {
        ...Brands_brands
      }
    }
  `,
)
