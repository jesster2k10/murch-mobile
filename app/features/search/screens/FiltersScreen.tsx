import React from 'react'
import {BottomCard, TextRow} from 'components'
import styled from 'styled-components/native'
import {push} from 'navigation/service'
import {routes} from 'navigation/routes'
import filters from '../data/filters'

const FiltersScreen = () => {
  const openFilter = (filter: any) => {
    push(routes.search.filter, {
      type: filter.type,
    })
  }

  return (
    <Container>
      <BottomCard title="Filters">
        {filters.map((filter) => (
          <TextRow
            title={filter.title}
            key={filter.type}
            onPress={() => openFilter(filter)}
            small
          />
        ))}
      </BottomCard>
    </Container>
  )
}

const Container = styled.View`
  height: ${({theme}) => theme.screenHeight}px;
  justify-content: flex-end;
`

export default FiltersScreen
