import styled, {css} from 'styled-components/native'
import {Body, Small} from 'components/typography'
import {rfs} from 'utils/rfs'
import {TextInputProps} from 'react-native'

export type BaseInputProps = {
  title?: string
  contentContainerStyle?: object
  titleStyle?: object
  inputStyle?: object
  error?: string | React.ReactNode
  additionalError?: string | null
  message?: string
  style?: object
} & TextInputProps

export const Row = styled.View`
  padding-top: 5px;
  padding-bottom: 10px;
  padding: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  justify-content: space-between;
  ${({theme}) => theme.borderBottom};
`

export const Column = styled(Row)`
  flex-direction: column;
`

export const TitleContainer = styled.View`
  padding-bottom: 5px;
  flex-direction: row;
  justify-content: space-between;
`

export const Title = styled<any>(Body)`
  font-size: ${rfs(11)}px;
  font-family: ${({theme}) => theme.fonts.regular}
  padding-bottom: 5px;
  /* ${({hasError, theme}) =>
    hasError &&
    css`
      color: ${theme.dangerDark};
    `} */
`

export const Error = styled(Title)`
  color: ${({theme}) => theme.dangerDark};
`

export const Message = styled<any>(Small)`
  color: gray;
  ${({hasError, theme}) =>
    hasError &&
    css`
      color: ${theme.dangerDark};
    `}
`

export const MessageContainer = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-bottom: ${({theme}) => theme.containerPadding}px;
  padding-top: 10px;
`
