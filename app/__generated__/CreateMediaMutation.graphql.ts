/* tslint:disable */
/* eslint-disable */
/* @relayHash 7099f5a02e4ab3a6c3219c9c303674ab */

import { ConcreteRequest } from "relay-runtime";
export type CreateMediaMutationVariables = {
    listingId: string;
    position: number;
    blobId: string;
};
export type CreateMediaMutationResponse = {
    readonly createMedia: {
        readonly listing: {
            readonly id: string;
            readonly media: ReadonlyArray<{
                readonly url: string;
                readonly position: number;
            }>;
        };
    } | null;
};
export type CreateMediaMutation = {
    readonly response: CreateMediaMutationResponse;
    readonly variables: CreateMediaMutationVariables;
};



/*
mutation CreateMediaMutation(
  $listingId: ID!
  $position: Int!
  $blobId: String!
) {
  createMedia(input: {listingId: $listingId, position: $position, blobId: $blobId}) {
    listing {
      id
      media {
        url
        position
      }
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "listingId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "position",
    "type": "Int!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "blobId",
    "type": "String!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "createMedia",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "blobId",
            "variableName": "blobId"
          },
          {
            "kind": "Variable",
            "name": "listingId",
            "variableName": "listingId"
          },
          {
            "kind": "Variable",
            "name": "position",
            "variableName": "position"
          }
        ]
      }
    ],
    "concreteType": "CreateMediaPayload",
    "plural": false,
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "listing",
        "storageKey": null,
        "args": null,
        "concreteType": "Listing",
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "id",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "media",
            "storageKey": null,
            "args": null,
            "concreteType": "Attachment",
            "plural": true,
            "selections": [
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "url",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "position",
                "args": null,
                "storageKey": null
              }
            ]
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
    "name": "CreateMediaMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateMediaMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "CreateMediaMutation",
    "id": null,
    "text": "mutation CreateMediaMutation(\n  $listingId: ID!\n  $position: Int!\n  $blobId: String!\n) {\n  createMedia(input: {listingId: $listingId, position: $position, blobId: $blobId}) {\n    listing {\n      id\n      media {\n        url\n        position\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'b66b9ff6c7d0ea709c658c81f5fe61c6';
export default node;
