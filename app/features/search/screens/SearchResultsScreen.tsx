import React from 'react'
import {Container, Query} from 'components'
import {useNavigation} from '@react-navigation/native'
import {graphql} from 'react-relay'
import SearchHeader from '../components/SearchHeader'
import SearchResultsList from '../components/SearchResultsList'

const SEARCH_QUERY = graphql`
  query SearchResultsScreenQuery($query: String!, $where: ListingSearchInput) {
    ...SearchResultsList_listings @arguments(query: $query, where: $where)
  }
`

const SearchResultsScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    header: () => <SearchHeader />,
  })

  return (
    <Container>
      <Query query={SEARCH_QUERY} variables={{query: 'vintag'}}>
        {({props, error, retry}) => (
          <SearchResultsList
            listings={props}
            loading={!props && !error}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default SearchResultsScreen
