import React, {useState} from 'react'
import {Query, Form} from 'components'
import {graphql} from 'react-relay'
import {useFormikContext} from 'formik'

const {SuggestionsInput} = Form

const SUGGESTIONS_QUERY = graphql`
  query TitleSuggestionsQuery($query: String!) {
    listings(query: $query, first: 5) {
      ...SuggestionsInput_listings
    }
  }
`

const TitleSuggestions = () => {
  const [selected, setSelected] = useState('')
  const {values, setFieldValue} = useFormikContext()
  const onSelect = (value: string) => {
    setFieldValue('title', value)
    setSelected(value)
  }
  return (
    <Query query={SUGGESTIONS_QUERY} variables={{query: values.title}}>
      {({props, error}) => (
        <SuggestionsInput
          name="title"
          title="Title"
          placeholder="Start typing to get suggestions"
          loading={!props && !error}
          listings={props && props.listings}
          onSelect={onSelect}
          selected={selected}
          clearButtonMode="while-editing"
        />
      )}
    </Query>
  )
}

export default TitleSuggestions
