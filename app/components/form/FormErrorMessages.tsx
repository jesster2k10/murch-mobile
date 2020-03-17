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
    <Banner>
      {messages.map(message => (
        <Message key={message}>• {message}</Message>
      ))}
    </Banner>
  )
}

const Banner = styled.View`
  margin: ${({theme}) => theme.containerPadding}px;
  padding: 10px;
  background-color: ${({theme}) => theme.dangerBackground};
  border: 0.5px solid ${({theme}) => theme.dangerDark};
  border-radius: 2px;
`

const Message = styled(Small)`
  margin-bottom: 5px;
`

export default FormErrorMessages
