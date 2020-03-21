/* tslint:disable */
/* eslint-disable */
/* @relayHash 232bba9c12a2be5bf66cbbd9b779ebec */

import { ConcreteRequest } from "relay-runtime";
export type AttachmentContentTypeEnum = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type UpdateMediaMutationVariables = {
    listingId: string;
    currentPosition: number;
    updatedPosition: number;
};
export type UpdateMediaMutationResponse = {
    readonly updateMedia: {
        readonly listing: {
            readonly id: string;
            readonly media: ReadonlyArray<{
                readonly type: AttachmentContentTypeEnum;
                readonly url: string;
                readonly position: number;
            }>;
        };
    } | null;
};
export type UpdateMediaMutation = {
    readonly response: UpdateMediaMutationResponse;
    readonly variables: UpdateMediaMutationVariables;
};



/*
mutation UpdateMediaMutation(
  $listingId: ID!
  $currentPosition: Int!
  $updatedPosition: Int!
) {
  updateMedia(input: {listingId: $listingId, currentPosition: $currentPosition, updatedPosition: $updatedPosition}) {
    listing {
      id
      media {
        type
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
    "name": "currentPosition",
    "type": "Int!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "updatedPosition",
    "type": "Int!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "updateMedia",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "currentPosition",
            "variableName": "currentPosition"
          },
          {
            "kind": "Variable",
            "name": "listingId",
            "variableName": "listingId"
          },
          {
            "kind": "Variable",
            "name": "updatedPosition",
            "variableName": "updatedPosition"
          }
        ]
      }
    ],
    "concreteType": "UpdateMediaPayload",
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
                "name": "type",
                "args": null,
                "storageKey": null
              },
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
    "name": "UpdateMediaMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "UpdateMediaMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "UpdateMediaMutation",
    "id": null,
    "text": "mutation UpdateMediaMutation(\n  $listingId: ID!\n  $currentPosition: Int!\n  $updatedPosition: Int!\n) {\n  updateMedia(input: {listingId: $listingId, currentPosition: $currentPosition, updatedPosition: $updatedPosition}) {\n    listing {\n      id\n      media {\n        type\n        url\n        position\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '497b200215f15a3a956d79afd1a194d9';
export default node;
