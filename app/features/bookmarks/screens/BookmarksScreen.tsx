import React from 'react'
import {graphql} from 'react-relay'
import {Container, Query, NavigationButton, NavigationButtons} from 'components'
import {useNavigation} from '@react-navigation/native'
import BookmarksList from '../components/BookmarksList'

const BOOKMARKS_QUERY = graphql`
  query BookmarksScreenQuery {
    viewer {
      ...BookmarksList_viewer
    }
  }
`

const BookmarksScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <Query query={BOOKMARKS_QUERY}>
        {({props, error, retry}) => (
          <BookmarksList
            viewer={props && props.viewer}
            error={error}
            retry={retry}
            loading={!props && !error}
          />
        )}
      </Query>
    </Container>
  )
}

export default BookmarksScreen
