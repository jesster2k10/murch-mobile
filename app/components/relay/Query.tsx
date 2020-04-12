import React from 'react'
import {GraphQLTaggedNode, OperationType} from 'relay-runtime'
import {QueryRenderer} from 'react-relay-offline'
import {ActivityIndicator} from 'react-native'
import {FetchPolicy} from 'relay-hooks'
import styled from 'styled-components/native'
import {ErrorState, ErrorStateProps} from 'components/states'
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
  handleLoading?: boolean
  handleError?: boolean
  errorStateProps?: Omit<ErrorStateProps, 'retry' | 'message'>
}

export function Query<T extends OperationType = any>({
  variables = {},
  children,
  query,
  fetchPolicy = 'store-or-network',
  handleLoading = false,
  handleError = false,
  errorStateProps = {},
}: QueryProps<T>) {
  const render = (props: any) => {
    const loading = !props.props && !props.error
    if (loading && handleLoading) {
      return (
        <LoadingContainer>
          <ActivityIndicator />
        </LoadingContainer>
      )
    }

    if (!props.props && props.error && handleError) {
      return (
        <ErrorState
          {...errorStateProps}
          message={props.error.message}
          retry={props.retry}
        />
      )
    }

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

const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`
