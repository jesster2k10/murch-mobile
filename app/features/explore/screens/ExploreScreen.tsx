/* eslint-disable react/destructuring-assignment */
import React, {useState} from 'react'
import {Container, SmallTitle, Query, ErrorState} from 'components'
import {graphql} from 'react-relay'
import {useNavigation} from '@react-navigation/native'
import styled from 'styled-components/native'
import {useAuth} from 'hooks'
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
  const [searchVisible, setSearchVisible] = useState(false)
  const {signedIn} = useAuth()

  setOptions({
    header: () => <ExploreHeader setSearchVisible={setSearchVisible} />,
  })

  return (
    <Container>
      <Query query={EXPLORE_QUERY} variables={{signedIn}}>
        {({props, error, retry}) => {
          if (signedIn) {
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

const Title = styled(SmallTitle)`
  margin-bottom: 5px;
`

export default ExploreScreen
