import React from 'react'
import {TouchableOpacity} from 'react-native'
import {Bold, Small} from 'components'
import {rfs} from 'theme/rfs'
import styled from 'styled-components/native'

interface UserStatProps {
  stat?: number | null
  label: string
  onPress?: () => void
}

const UserStat = ({stat, label, onPress}: UserStatProps) => (
  <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
    <Stat>
      <Title>{stat || 0}</Title>
      <Label>{label}</Label>
    </Stat>
  </TouchableOpacity>
)

const Stat = styled.View`
  justify-content: center;
  align-items: center;
`

const Title = styled(Bold)`
  font-family: ${({theme}) => theme.fonts.medium};
  margin-bottom: 4px;
`

const Label = styled(Small)`
  font-size: ${rfs(10)};
`

export default UserStat
