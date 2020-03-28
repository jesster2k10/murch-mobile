import React, {useState, useCallback, useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useRoute} from '@react-navigation/native'
import styled from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import get from 'lodash/get'
import CategoryTag from './CategoryTag'
import {ApiCategory} from '../store/reducer'
import actions from '../store/actions'
import selectors from '../store/selectors'

interface CategoryListProps {
  categories?: ApiCategory[]
}

enum Levels {
  PARENT,
  CHILD,
  NESTED_CHILD,
}

const Categories = ({categories = []}: CategoryListProps) => {
  const [selectedCategory, setSelectedCategory] = useState<any>({})
  const dispatch = useDispatch()
  const {params: {destination = ''} = {}} = useRoute<any>()

  const selectedParent = selectedCategory[Levels.PARENT]
  const childCategory = selectedCategory[Levels.CHILD]
  const nestedChildCategory = selectedCategory[Levels.NESTED_CHILD]

  const selectCategory = useCallback(
    (category: ApiCategory, checked?: boolean) => {
      if (checked) {
        dispatch(actions.select({destination, category}))
      } else {
        dispatch(actions.remove({destination, category}))
      }
    },
    [dispatch, destination],
  )

  const handleSelect = (level: number) => (
    category: ApiCategory,
    checked: boolean,
  ) => {
    const hasSubcategories = !isEmpty(category.subcategories)
    if (!hasSubcategories) {
      selectCategory(category, checked)
      setSelectedCategory({
        ...selectedCategory,
        [level]: category,
      })
    } else {
      if (level === Levels.PARENT) {
        setSelectedCategory({[Levels.PARENT]: category})
      } else if (level === Levels.CHILD) {
        setSelectedCategory({
          [Levels.PARENT]: selectedParent,
          [Levels.CHILD]: category,
        })
      } else {
        setSelectedCategory({
          ...selectedCategory,
          [level]: category,
        })
      }
    }
  }

  return (
    <Container>
      <Grid>
        {categories?.map(node => (
          <CategoryTag
            key={node.id}
            category={node}
            onSelect={handleSelect(Levels.PARENT)}
            selected={selectedParent}
          />
        ))}
      </Grid>
      {selectedParent && !isEmpty(selectedParent.subcategories) && (
        <Selected>
          <Grid>
            {selectedParent.subcategories?.map((node: ApiCategory) => (
              <CategoryTag
                key={get(node, 'id')}
                category={node}
                onSelect={handleSelect(Levels.CHILD)}
                selected={childCategory}
              />
            ))}
          </Grid>
        </Selected>
      )}
      {childCategory && !isEmpty(childCategory.subcategories) && (
        <Selected>
          <Grid>
            {childCategory.subcategories?.map((node: ApiCategory) => {
              return (
                <CategoryTag
                  key={get(node, 'id')}
                  category={node}
                  onSelect={handleSelect(Levels.NESTED_CHILD)}
                  selected={nestedChildCategory}
                />
              )
            })}
          </Grid>
        </Selected>
      )}
    </Container>
  )
}

const Container = styled.ScrollView``

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  padding-top: ${({theme}) => theme.containerPadding}px;
  padding-left: ${({theme}) => theme.containerPadding}px;
`

const Selected = styled.View`
  ${({theme}) => theme.borderTop}
  padding-top: ${({theme}) => theme.containerPadding}px;
  margin-top: 10px;
`

export default Categories
