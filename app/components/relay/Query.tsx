import React from 'react'
import {GraphQLTaggedNode, OperationType} from 'relay-runtime'
import {QueryRenderer} from 'react-relay-offline'
import {FetchPolicy} from 'relay-hooks'
import environment from '../../relay/environment'

export interface QueryProps<T extends OperationType> {
  query: GraphQLTaggedNode
  children: (renderProps: {
    error?: Error | null
    props?: T['response']
    retry: (() => void) | null
    loading: boolean
  }) => React.ReactNode
  variables?: T['variables']
  fetchPolicy?: FetchPolicy
}

export function Query<T extends OperationType = any>({
  variables = {},
  children,
  query,
  fetchPolicy = 'store-or-network',
}: QueryProps<T>) {
  const render = (props: any) => {
    return children({...props, loading: !props.props && !props.error})
  }

  return (
    <QueryRenderer
      environment={environment}
      variables={variables}
      fetchPolicy={fetchPolicy}
      render={render}
      query={query}
    />
  )
}
