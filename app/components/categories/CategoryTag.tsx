import React, {useState} from 'react'
import {TouchableOpacity} from 'react-native'
import {Icon} from 'components/layout'
import {Small} from 'components/typography'
import styled, {css} from 'styled-components/native'
import {ApiCategory} from 'reducers/categories'
import {useColorScheme} from 'react-native-appearance'

interface CategoryTagProps {
  category: ApiCategory
  onSelect: (category: ApiCategory, checked: boolean) => void
  selected?: ApiCategory | null | undefined
}

const CategoryTag = ({category, onSelect, selected}: CategoryTagProps) => {
  const scheme = useColorScheme()
  const borderColor = scheme === 'dark' ? 'rgb(28, 28, 28)' : undefined
  const checkedColor = scheme === 'dark' ? 'rgb(15, 15, 15)' : undefined
  const isSelected = selected?.id === category?.id
  const [checked, setChecked] = useState(isSelected)
  const handlePress = () => {
    onSelect(category, !checked)
    setChecked(!checked)
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      key={category.id}
      onPress={handlePress}>
      <Badge
        selected={checked}
        style={[{borderColor}, checked ? {backgroundColor: checkedColor} : {}]}>
        {category.icon_name && category.icon_type ? (
          <BadgeIcon
            type={category.icon_type}
            icon={category.icon_name}
            size={17}
            selected={checked}
          />
        ) : null}
        <BadgeText selected={checked}>{category.name}</BadgeText>
      </Badge>
    </TouchableOpacity>
  )
}

const Badge = styled.View<{selected?: boolean}>`
  width: ${({theme}) => theme.screenWidth / 2 - 20};
  padding: 10px;
  margin-right: 10px;
  margin-bottom: 10px;
  border-width: 0.5px;
  border-radius: 5px;
  border-color: ${({theme}) => theme.extraLightGray};
  flex-direction: row;
  align-items: center;
  ${({selected, theme}) =>
    selected &&
    css`
      background-color: ${theme.text};
    `}
`

const BadgeIcon = styled(Icon)<{selected?: boolean}>`
  margin-right: 5px;
  ${({selected}) =>
    selected &&
    css`
      color: white;
    `}
`

const BadgeText = styled(Small)<{selected?: boolean}>`
  ${({selected}) =>
    selected &&
    css`
      color: white;
    `}
`

export default CategoryTag
