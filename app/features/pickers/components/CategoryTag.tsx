import React from 'react'
import {TouchableOpacity} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {Small, Icon} from 'components'
import styled from 'styled-components/native'
import {CategoryTag_category} from 'generated/CategoryTag_category.graphql'

interface CategoryTagProps {
  category: CategoryTag_category | null
  onSelect: (category: CategoryTag_category) => void
}

const CategoryTag = ({category, onSelect}: CategoryTagProps) => {
  if (!category) return null

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      key={category.id}
      onPress={() => onSelect(category)}>
      <Badge>
        {category.iconName && category.iconType ? (
          <BadgeIcon
            type={category.iconType as any}
            icon={category.iconName}
            size={17}
          />
        ) : null}
        <BadgeText>{category.name}</BadgeText>
      </Badge>
    </TouchableOpacity>
  )
}

const Badge = styled.View`
  width: ${({theme}) => theme.screenWidth / 2 - 20};
  padding: 10px;
  margin-right: 10px;
  margin-bottom: 10px;
  border-width: 0.5px;
  border-radius: 5px;
  border-color: ${({theme}) => theme.extraLightGray};
  flex-direction: row;
  align-items: center;
`

const BadgeIcon = styled(Icon)`
  margin-right: 5px;
`

const BadgeText = styled(Small)``

export default createFragmentContainer(CategoryTag, {
  category: graphql`
    fragment CategoryTag_category on Category {
      id
      name
      hasSubcategories
      iconName
      iconType
      subcategories {
        nodes {
          id
          name
          hasSubcategories
          iconName
          iconType
        }
      }
    }
  `,
})
