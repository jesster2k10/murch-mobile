/* tslint:disable */
/* eslint-disable */
/* @relayHash ad848c32c574840995bb15ce71c38a4c */

import { ConcreteRequest } from "relay-runtime";
export type DeleteMediaMutationVariables = {
    listingId: string;
    position: number;
};
export type DeleteMediaMutationResponse = {
    readonly deleteMedia: {
        readonly listing: {
            readonly id: string;
            readonly media: ReadonlyArray<{
                readonly url: string;
                readonly position: number;
            }>;
        };
    } | null;
};
export type DeleteMediaMutation = {
    readonly response: DeleteMediaMutationResponse;
    readonly variables: DeleteMediaMutationVariables;
};



/*
mutation DeleteMediaMutation(
  $listingId: ID!
  $position: Int!
) {
  deleteMedia(input: {listingId: $listingId, position: $position}) {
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
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "deleteMedia",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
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
    "concreteType": "DestroyMediaPayload",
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
    "name": "DeleteMediaMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "DeleteMediaMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "DeleteMediaMutation",
    "id": null,
    "text": "mutation DeleteMediaMutation(\n  $listingId: ID!\n  $position: Int!\n) {\n  deleteMedia(input: {listingId: $listingId, position: $position}) {\n    listing {\n      id\n      media {\n        url\n        position\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'be546dd19bc8a682e11ce7500789c744';
export default node;
