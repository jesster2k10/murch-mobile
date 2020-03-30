import React, {useState} from 'react'
import {Query, Form} from 'components'
import {graphql} from 'react-relay'
import {useFormikContext} from 'formik'
import {CreateListingForm} from '../../forms/create'

const {SuggestionsInput} = Form

const SUGGESTIONS_QUERY = graphql`
  query CreateListingTitleQuery($query: String!) {
    listings(query: $query, limit: 5) {
      ...SuggestionsInput_listings
    }
  }
`

const CreateListingTitle = () => {
  const [selected, setSelected] = useState('')
  const {values, setFieldValue} = useFormikContext<CreateListingForm>()
  const onSelect = (value: string) => {
    setFieldValue('title', value)
    setSelected(value)
  }
  return (
    <Query query={SUGGESTIONS_QUERY} variables={{query: values.title}}>
      {({props, error}) => (
        <SuggestionsInput
          name="title"
          title="Title *"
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

export default CreateListingTitle
