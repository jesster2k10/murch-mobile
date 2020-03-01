import React, {Fragment, useState, useCallback} from 'react'
import {ListRenderItemInfo} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {CategoriesList_categories} from 'generated/CategoriesList_categories.graphql'
import {List, TextRow, Text} from 'components'
import isEmpty from 'lodash/isEmpty'
import styled from 'styled-components/native'
import Accordion from 'react-native-collapsible/Accordion'

interface CategoriesListProps {
  categories?: CategoriesList_categories
  loading?: boolean
  error?: any
  retry?: any
}

const CategoriesList = ({
  categories,
  loading,
  error,
  retry,
}: CategoriesListProps) => {
  const data = categories?.nodes?.filter(node => !isEmpty(node)) || []
  const [activeSections, setActiveSections] = useState<number[]>([])
  const [activeNestedSections, setActiveNestedSections] = useState<number[]>([])
  const renderHeader = (item: any) => <TextRow title={item?.name} />
  const renderNestedContent = (item: any) => {
    if (!item?.subcategories) {
      return <TextRow title={item?.name} small />
    }
    const subcategories =
      item.subcategories?.nodes?.filter(node => !isEmpty(node)) || []

    const renderSubContent = (item: any) => {
      if (!item.subcategories) {
        return null
      }

      return (
        <SubCategory>{item.subcategories?.nodes.map(renderHeader)}</SubCategory>
      )
    }

    return (
      <Accordion
        sections={subcategories}
        renderHeader={renderHeader}
        renderContent={_ => <></>}
        renderSectionTitle={_ => <></>}
        onChange={setActiveNestedSections}
        activeSections={activeNestedSections}
      />
    )
  }

  const renderContent = (item: any) => {
    if (!item.subcategories) {
      return null
    }

    return (
      <SubCategory>
        {item.subcategories?.nodes.map(renderNestedContent)}
      </SubCategory>
    )
  }
  return (
    <Accordion
      sections={data}
      renderHeader={renderHeader}
      renderContent={renderContent}
      renderSectionTitle={_ => <></>}
      activeSections={activeSections}
      onChange={setActiveSections}
    />
  )
}

const SubCategory = styled.View`
  padding-left: 20px;
`

export default createFragmentContainer(CategoriesList, {
  categories: graphql`
    fragment CategoriesList_categories on CategoryConnection {
      nodes {
        name
        id
        subcategories {
          nodes {
            id
            name
            subcategories {
              nodes {
                id
                name
              }
            }
          }
        }
      }
    }
  `,
})
