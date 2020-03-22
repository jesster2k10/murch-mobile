import React from 'react'
import {HintEmoji, Hint} from 'components/typography/Hint'
import styled from 'styled-components/native'
import {Uppercase} from 'components/typography'
import {ActivityIndicator} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {SuggestionsInput_listings} from 'generated/SuggestionsInput_listings.graphql'
import isEmpty from 'lodash/isEmpty'
import InputRow, {InputRowProps} from './InputRow'
import CheckRow from './CheckRow'

export type SuggestionsInputProps = {
  hint?: string
  hintEmoji?: HintEmoji
  listings?: SuggestionsInput_listings
  loading?: boolean
  title?: string
  onSelect: (suggestion: string) => void
  scrollable?: boolean
  maxItems?: number
  selected?: string
  error?: string
} & InputRowProps

const SuggestionsInput = ({
  listings,
  loading,
  hint,
  hintEmoji,
  scrollable,
  onSelect,
  selected,
  ...props
}: SuggestionsInputProps) => {
  const results = (listings && listings.results) || []
  const hasResults = results.length > 0
  const Suggestions: any = scrollable ? SuggestionsScroll : SuggestionsView
  const hideResults = results.filter(item => item.title === selected).length > 0
  return (
    <Container>
      <InputContainer>
        <InputRow {...props} />
        {loading && (
          <Loading>
            <ActivityIndicator />
          </Loading>
        )}
      </InputContainer>
      {hint ? (
        <HintContainer>
          <Hint emoji={hintEmoji}>{hint}</Hint>
        </HintContainer>
      ) : null}
      {hasResults && !hideResults && (
        <SuggestionsContainer>
          <SuggestionsTitle>Suggestions</SuggestionsTitle>
          <Suggestions>
            {results.map(result => {
              if (!result) return null
              return (
                <CheckRow
                  title={result.title}
                  key={result.id}
                  onChange={() => onSelect(result.title)}
                  value={selected === result.title}
                />
              )
            })}
          </Suggestions>
        </SuggestionsContainer>
      )}
    </Container>
  )
}

const Container = styled.View`
  flex-direction: column;
`

const InputContainer = styled.View`
  justify-content: center;
`

const Loading = styled.View`
  position: absolute;
  right: ${({theme}) => theme.containerPadding};
`

const HintContainer = styled.View`
  padding-bottom: 15px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

const SuggestionsScroll = styled.ScrollView`
  flex-direction: column;
  max-height: 300px;
  padding-top: 10px;
`

const SuggestionsView = styled.View`
  flex-direction: column;
`

const SuggestionsContainer = styled.View`
  flex-direction: column;
  margin-bottom: 15px;
  padding-top: 10px;
`

const SuggestionsTitle = styled(Uppercase)`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

export default createFragmentContainer(SuggestionsInput, {
  listings: graphql`
    fragment SuggestionsInput_listings on ListingSearchResults {
      results {
        id
        title
      }
    }
  `,
})
