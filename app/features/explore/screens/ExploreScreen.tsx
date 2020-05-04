import React, {useState} from 'react'
import {Container, Query, ErrorState} from 'components'
import {graphql} from 'react-relay'
import {useNavigation} from '@react-navigation/native'
import {useStore} from 'hooks'
import {observer} from 'mobx-react'
import ExploreHeader from '../components/ExploreHeader'
import ExploreLoader from '../components/ExploreLoader'
import PublicExplore from '../components/PublicExplore'

const EXPLORE_QUERY = graphql`
  query ExploreScreenQuery($signedIn: Boolean!) {
    viewer {
      ...RecommendedUsers_viewer @include(if: $signedIn)
    }

    ...PublicExplore_query @skip(if: $signedIn)
  }
`

const ExploreScreen = () => {
  const {setOptions} = useNavigation()
  const [, setSearchVisible] = useState(false)
  const {auth: store} = useStore()

  setOptions({
    header: () => <ExploreHeader setSearchVisible={setSearchVisible} />,
  })

  return (
    <Container>
      <Query query={EXPLORE_QUERY} variables={{signedIn: store.signedIn}}>
        {({props, error, retry}) => {
          if (store.signedIn) {
            if (props && props.viewer) {
              return <></>
            } else if (!props && error) {
              return <ErrorState message={error.message} retry={retry} />
            } else {
              return <ExploreLoader />
            }
          } else {
            return (
              <PublicExplore
                query={props}
                loading={!props && !error}
                retry={retry}
                error={error}
              />
            )
          }
        }}
      </Query>
    </Container>
  )
}

export default observer(ExploreScreen)
