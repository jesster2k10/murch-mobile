import React from 'react'
import {QueryRenderer, GraphQLTaggedNode} from 'react-relay'
import {OperationType} from 'relay-runtime'
import {environment} from '../../store/relay'

export interface QueryProps<T extends OperationType> {
  query: GraphQLTaggedNode | null | undefined
  children: (renderProps: {
    error?: Error | null
    props?: T['response']
    retry: (() => void) | null
    loading: boolean
  }) => React.ReactNode
  variables?: T['variables']
}

export function Query<T extends OperationType = any>({
  variables = {},
  children,
  query,
}: QueryProps<T>) {
  return (
    <QueryRenderer
      environment={environment}
      variables={variables}
      render={props =>
        children({...props, loading: !props.props && !props.error})
      }
      query={query}
    />
  )
}
