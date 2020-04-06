import styled from 'styled-components/native'
import {Body} from 'components'

export const Header = styled.View`
  width: 100%;
  flex-direction: column;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: 25px;
`

export const Title = styled(Body)`
  font-size: ${({theme}) => theme.rfs(18)}px;
  text-align: center;
  margin-bottom: 10px;
`

export const Message = styled(Body)`
  text-align: center;
  font-size: 14px;
`
