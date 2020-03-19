import {graphql} from 'react-relay'
import {
  CreateUploadMutationResponse,
  CreateUploadMutationVariables,
} from 'generated/CreateUploadMutation.graphql'
import {mutate} from 'store/mutations'

const mutation = graphql`
  mutation CreateUploadMutation(
    $filename: String!
    $contentType: String!
    $checksum: String!
    $byteSize: Int!
  ) {
    createDirectUpload(
      input: {
        filename: $filename
        contentType: $contentType
        checksum: $checksum
        byteSize: $byteSize
      }
    ) {
      directUpload {
        blobId
        headers
        signedBlobId
        url
      }
    }
  }
`

function commit(variables: CreateUploadMutationVariables) {
  return mutate<CreateUploadMutationResponse | undefined>({
    mutation,
    variables,
  })
}

export default {commit}
