import React from 'react'
import {Switch, StyleSheet} from 'react-native'
import {Body, Small} from 'components/typography'
import styled, {css} from 'styled-components/native'
import {
  BaseInputProps,
  TitleContainer,
  Message,
  Row,
  MessageContainer,
} from './Base'

export type SwitchRowProps = {
  value?: boolean
  onValueChange?: (value: boolean) => void
  onChangeText?: any
  small?: boolean
} & Pick<
  BaseInputProps,
  'contentContainerStyle' | 'title' | 'message' | 'titleStyle' | 'error'
>

const SwitchRow: React.FC<SwitchRowProps> = ({
  title,
  value,
  onValueChange,
  onChangeText,
  message,
  contentContainerStyle,
  titleStyle,
  small,
}: SwitchRowProps): JSX.Element => (
  <Container>
    <Column style={contentContainerStyle} small={small}>
      <Details>
        {small ? (
          <Small style={titleStyle}>{title}</Small>
        ) : (
          <Title style={titleStyle}>{title}</Title>
        )}
        <Switch
          value={value}
          onValueChange={onValueChange || onChangeText}
          style={small && styles.smallSwitch}
        />
      </Details>
    </Column>
    {message && (
      <MessageContainer>
        <Message>{message}</Message>
      </MessageContainer>
    )}
  </Container>
)

const Container = styled.View``

const Column = styled(Row)<any>`
  flex-direction: column;
  ${({small}) =>
    small &&
    css`
      padding-top: 10px;
      padding-bottom: 10px;
    `}
`

const Details = styled(TitleContainer)`
  align-items: center;
`

const Title = styled(Body)``

const styles = StyleSheet.create({
  smallSwitch: {
    transform: [{scaleX: 0.8}, {scaleY: 0.8}],
  },
})

export default SwitchRow
