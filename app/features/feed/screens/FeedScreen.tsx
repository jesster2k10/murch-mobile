import React from 'react'
import {Container, Text, Query} from 'components'
import {observer} from 'mobx-react'
import {graphql} from 'react-relay'
import {ActivityIndicator} from 'react-native'
import FeedList from '../components/FeedList'

const FEED_QUERY = graphql`
  query FeedQuery {
    viewer {
      ...FeedList_viewer
    }
  }
`

export const FeedScreen = observer(() => {
  return (
    <Container>
      <Query query={FEED_QUERY} variables={{}}>
        {({error, props}) => {
          if (error) {
            return <Text>{JSON.stringify(error)}</Text>
          }

          if (props) {
            const {viewer} = props
            return <FeedList viewer={viewer} />
          }

          return <ActivityIndicator />
        }}
      </Query>
    </Container>
  )
})
