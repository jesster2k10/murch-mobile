/* eslint-disable react/destructuring-assignment */
import React, {useState} from 'react'
import {Container, SmallTitle, Small, ErrorState, Query} from 'components'
import {graphql} from 'react-relay'
import {ScrollView} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import styled from 'styled-components/native'
import ExploreHeader from '../components/ExploreHeader'
import ExploreLoader from '../components/ExploreLoader'
import RecommendedUsers from '../components/RecommendedUsers'

interface ExploreScreenProps {}

const EXPLORE_QUERY = graphql`
  query ExploreScreenQuery {
    viewer {
      ...RecommendedUsers_viewer
    }
  }
`

const ExploreScreen = () => {
  const {setOptions} = useNavigation()
  const [searchVisible, setSearchVisible] = useState(false)

  setOptions({
    header: () => <ExploreHeader setSearchVisible={setSearchVisible} />,
  })

  return (
    <Container>
      <Query query={EXPLORE_QUERY}>
        {({props, error}) => {
          if (props && props.viewer) {
            return (
              <ScrollView>
                <RecommendedUsers viewer={props.viewer} />
                <Title>For You</Title>
                <Small>
                  Curated recommendations based your likes, preferences and
                  purchase history
                </Small>
              </ScrollView>
            )
          } else if (!props && error) {
            return <ErrorState />
          } else {
            return <ExploreLoader />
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
