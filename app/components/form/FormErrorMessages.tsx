import React from 'react'
import isEmpty from 'lodash/isEmpty'
import styled from 'styled-components/native'
import {Small} from 'components/typography'

interface FormErrorMessagesProps {
  messages?: readonly string[]
}

const FormErrorMessages = ({messages}: FormErrorMessagesProps) => {
  if (!messages || isEmpty(messages)) {
    return null
  }

  return (
    <Container>
      <Banner>
        {messages.map((message) => (
          <Message key={message}>• {message}</Message>
        ))}
      </Banner>
    </Container>
  )
}

const Container = styled.View`
  padding-top: ${({theme}) => theme.containerPadding}px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  background-color: #fff;
`

const Banner = styled.View`
  padding: 10px;
  background-color: ${({theme}) => theme.dangerBackground};
  border: 0.5px solid ${({theme}) => theme.dangerDark};
  border-radius: 2px;
  padding-top: 12.5px;
`

const Message = styled(Small)`
  margin-bottom: 5px;
`

export default FormErrorMessages
