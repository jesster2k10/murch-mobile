import React from 'react'
import {useNavigation} from '@react-navigation/native'
import {Container, Query} from 'components'
import {graphql} from 'react-relay'
import ExploreHeader from '../components/ExploreHeader'
import ExploreGrid from '../components/ExploreGrid'

const EXPLORE_QUERY = graphql`
  query ExploreScreenQuery {
    viewer {
      ...ExploreGrid_viewer
    }
  }
`

const ExploreScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    header: () => <ExploreHeader />,
  })

  return (
    <Container>
      <Query query={EXPLORE_QUERY}>
        {({props, error, retry}) => (
          <ExploreGrid
            loading={!props && !error}
            viewer={props && props.viewer}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export {ExploreScreen}
