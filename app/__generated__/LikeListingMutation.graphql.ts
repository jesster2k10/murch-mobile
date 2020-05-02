/* tslint:disable */
/* eslint-disable */
/* @relayHash b31c60481cc110730aceb3b89daaeae6 */

import { ConcreteRequest } from "relay-runtime";
export type LikeListingMutationVariables = {
    listingId: string;
    liked: boolean;
};
export type LikeListingMutationResponse = {
    readonly likeListing: {
        readonly listing: {
            readonly id: string;
            readonly liked: boolean;
            readonly likesCount: number | null;
            readonly likes: {
                readonly nodes: ReadonlyArray<{
                    readonly id: string;
                    readonly username: string | null;
                    readonly avatar: {
                        readonly url: string;
                    } | null;
                } | null> | null;
            } | null;
        } | null;
    } | null;
};
export type LikeListingMutation = {
    readonly response: LikeListingMutationResponse;
    readonly variables: LikeListingMutationVariables;
};



/*
mutation LikeListingMutation(
  $listingId: ID!
  $liked: Boolean!
) {
  likeListing(input: {listingId: $listingId, liked: $liked}) {
    listing {
      id
      liked
      likesCount
      likes(first: 2) {
        nodes {
          id
          username
          avatar {
            url
          }
        }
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
    "name": "liked",
    "type": "Boolean!",
    "defaultValue": null
  }
],
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v2 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "likeListing",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "liked",
            "variableName": "liked"
          },
          {
            "kind": "Variable",
            "name": "listingId",
            "variableName": "listingId"
          }
        ]
      }
    ],
    "concreteType": "LikeListingPayload",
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
          (v1/*: any*/),
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "liked",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "likesCount",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "likes",
            "storageKey": "likes(first:2)",
            "args": [
              {
                "kind": "Literal",
                "name": "first",
                "value": 2
              }
            ],
            "concreteType": "UserConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "nodes",
                "storageKey": null,
                "args": null,
                "concreteType": "User",
                "plural": true,
                "selections": [
                  (v1/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "username",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "avatar",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Attachment",
                    "plural": false,
                    "selections": [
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
    "name": "LikeListingMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v2/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "LikeListingMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v2/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "LikeListingMutation",
    "id": null,
    "text": "mutation LikeListingMutation(\n  $listingId: ID!\n  $liked: Boolean!\n) {\n  likeListing(input: {listingId: $listingId, liked: $liked}) {\n    listing {\n      id\n      liked\n      likesCount\n      likes(first: 2) {\n        nodes {\n          id\n          username\n          avatar {\n            url\n          }\n        }\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'c68cdbd2522a5c8699f4111c4dfd8955';
export default node;
