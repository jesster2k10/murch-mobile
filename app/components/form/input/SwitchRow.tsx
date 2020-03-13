import React from 'react'
import {Switch} from 'react-native'
import {Body, Small} from 'components/typography'
import styled from 'styled-components/native'
import {BaseInputProps, TitleContainer, Message, Row} from './Base'

export type SwitchRowProps = {
  value?: boolean
  onValueChange?: (value: boolean) => void
  small?: boolean
} & Pick<
  BaseInputProps,
  'contentContainerStyle' | 'title' | 'message' | 'titleStyle' | 'error'
>

const SwitchRow: React.FC<SwitchRowProps> = ({
  title,
  value,
  onValueChange,
  message,
  contentContainerStyle,
  titleStyle,
  small,
}: SwitchRowProps): JSX.Element => (
  <Container style={contentContainerStyle}>
    <Details>
      {small ? (
        <Small style={titleStyle}>{title}</Small>
      ) : (
        <Title style={titleStyle}>{title}</Title>
      )}
      <Switch value={value} onValueChange={onValueChange} />
    </Details>
    {message && <Message>{message}</Message>}
  </Container>
)

const Container = styled(Row)`
  flex-direction: column;
`

const Details = styled(TitleContainer)`
  align-items: center;
`

const Title = styled(Body)``

export default SwitchRow
