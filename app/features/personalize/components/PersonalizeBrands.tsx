import React, {useState, useEffect} from 'react'
import {graphql, createRefetchContainer, RelayRefetchProp} from 'react-relay'
import {PersonalizeBrands_query} from 'generated/PersonalizeBrands_query.graphql'
import BubbleSelect, {Bubble, BubbleNode} from 'react-native-bubble-select'
import {metrics, fontFamilies} from 'theme'
import {ProgressCircle, Button} from 'components'
import styled from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import {Header, Title, Message} from './Common'

interface PersonalizeBrandsProps {
  query: PersonalizeBrands_query
  relay: RelayRefetchProp
}

const PersonalizeBrands = ({query, relay}: PersonalizeBrandsProps) => {
  const [loadMoreLoading, setLoadMoreLoading] = useState(false)
  const [selection, setSelection] = useState<BubbleNode[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const onSelect = (node: BubbleNode) => {
    setSelection(selection.concat(node))
  }
  const onDeselect = (node: BubbleNode) => {
    setSelection(selection.filter(item => item.id !== node.id))
  }
  const loadMore = () => {
    setLoadMoreLoading(true)
    const refetchVariables = ({count}: any) => ({
      count: 5,
      random: true,
    })
    relay.refetch(refetchVariables, null, () => setLoadMoreLoading(false), {
      force: true,
    })
  }

  useEffect(() => {
    const nodes = query.brands?.edges
      ?.map(edge => edge?.node)
      .filter(node => !isEmpty(node))
    setBrands(nodes || [])
  }, [query])

  return (
    <Container>
      <Header>
        <Title>Choose three or more favorites</Title>
        <Message>
          Tap on the brands you like, hold on the ones you don&#39;t
        </Message>
      </Header>
      <BubbleSelect
        width={metrics.screenWidth}
        height={metrics.screenHeight}
        fontName={fontFamilies.medium}
        onSelect={onSelect}
        onDeselect={onDeselect}
        color="white"
        borderColor="black"
        borderWidth={1}
        fontColor="black"
        selectedColor="black"
        selectedFontColor="white"
        fontSize={15}>
        {brands.map(node => (
          <Bubble key={node!.id} id={node!.id} text={node!.name} />
        ))}
      </BubbleSelect>
      <Footer>
        {brands.length < 40 && (
          <Button loading={loadMoreLoading} onPress={loadMore}>
            Load More
          </Button>
        )}
      </Footer>
    </Container>
  )
}

const Container = styled.SafeAreaView`
  flex: 1;
`

const Footer = styled.View`
  align-items: center;
`

const Progress = styled(ProgressCircle)`
  height: 75px;
`

export default createRefetchContainer(
  PersonalizeBrands,
  {
    query: graphql`
      fragment PersonalizeBrands_query on Query
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 15}
          random: {type: "Boolean", defaultValue: false}
        ) {
        brands(random: $random, first: $count, query: "*") {
          edges {
            node {
              id
              name
            }
          }
        }
      }
    `,
  },
  graphql`
    query PersonalizeBrandsRefetchQuery($random: Boolean, $count: Int!) {
      ...PersonalizeBrands_query @arguments(count: $count, random: $random)
    }
  `,
)
