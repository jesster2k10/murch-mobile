import styled from 'styled-components/native'

type CaptionProps = {
  uppercase?: boolean
}

const Caption = styled.Text<CaptionProps>`
  ${({theme}) => theme.fontStyles.caption}
  ${({uppercase, theme}) =>
    uppercase ? (theme.fontStyles.captionUppercase as any) : ''}
`

export default Caption
