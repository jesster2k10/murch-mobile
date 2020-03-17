import React from 'react'
import {Body} from 'components'
import styled from 'styled-components/native'

const SalesChartHeader = () => (
  <Container>
    <Title>42 Sales</Title>
    <Amount>€2.3k</Amount>
  </Container>
)

const Container = styled.View`
  margin-top: ${({theme}) => theme.containerPadding}px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

const Title = styled(Body)`
  font-size: ${({theme}) => theme.rfs(18)};
`

const Amount = styled(Title)`
  font-size: ${({theme}) => theme.rfs(18)};
`

export default SalesChartHeader
