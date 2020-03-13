import React from 'react'
import styled from 'styled-components/native'
import {IconButton, Small} from 'components'
import {routes} from 'navigation/routes'
import {useNavigation} from '@react-navigation/native'

interface FilterBarProps {
  count?: number
}

const FilterBar = ({count}: FilterBarProps) => {
  const {navigate} = useNavigation()
  return (
    <Container>
      <Small>{`${count} search results`}</Small>
      <Icons>
        <FilterButton
          type="feather"
          icon="filter"
          size={20}
          onPress={() => navigate(routes.search.filters)}
        />
        <SortButton type="md" icon="sort" size={20} />
      </Icons>
    </Container>
  )
}

const Container = styled.View`
  ${({theme}) => theme.borderBottom}
  width: 100%;
  padding: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  justify-content: space-between;
`

const Icons = styled.View`
  flex-direction: row;
`

const FilterButton = styled(IconButton)`
  margin-right: 5px;
`

const SortButton = styled(IconButton)``

export default FilterBar
