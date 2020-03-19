/* tslint:disable */
/* eslint-disable */
/* @relayHash 10073f030b48077d3d7689808641addb */

import { ConcreteRequest } from "relay-runtime";
export type CreateUploadMutationVariables = {
    filename: string;
    contentType: string;
    checksum: string;
    byteSize: number;
};
export type CreateUploadMutationResponse = {
    readonly createDirectUpload: {
        readonly directUpload: {
            readonly blobId: string;
            readonly headers: unknown;
            readonly signedBlobId: string;
            readonly url: string;
        };
    } | null;
};
export type CreateUploadMutation = {
    readonly response: CreateUploadMutationResponse;
    readonly variables: CreateUploadMutationVariables;
};



/*
mutation CreateUploadMutation(
  $filename: String!
  $contentType: String!
  $checksum: String!
  $byteSize: Int!
) {
  createDirectUpload(input: {filename: $filename, contentType: $contentType, checksum: $checksum, byteSize: $byteSize}) {
    directUpload {
      blobId
      headers
      signedBlobId
      url
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "filename",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "contentType",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "checksum",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "byteSize",
    "type": "Int!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "createDirectUpload",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "byteSize",
            "variableName": "byteSize"
          },
          {
            "kind": "Variable",
            "name": "checksum",
            "variableName": "checksum"
          },
          {
            "kind": "Variable",
            "name": "contentType",
            "variableName": "contentType"
          },
          {
            "kind": "Variable",
            "name": "filename",
            "variableName": "filename"
          }
        ]
      }
    ],
    "concreteType": "CreateDirectUploadPayload",
    "plural": false,
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "directUpload",
        "storageKey": null,
        "args": null,
        "concreteType": "DirectUpload",
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "blobId",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "headers",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "signedBlobId",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "url",
            "args": null,
            "storageKey": null
          }
        ]
      }
    ]
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CreateUploadMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateUploadMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "CreateUploadMutation",
    "id": null,
    "text": "mutation CreateUploadMutation(\n  $filename: String!\n  $contentType: String!\n  $checksum: String!\n  $byteSize: Int!\n) {\n  createDirectUpload(input: {filename: $filename, contentType: $contentType, checksum: $checksum, byteSize: $byteSize}) {\n    directUpload {\n      blobId\n      headers\n      signedBlobId\n      url\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '3b104544755b3e32c27484ace12c1dec';
export default node;
