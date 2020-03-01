/* tslint:disable */
/* eslint-disable */
/* @relayHash 64ea0c4b93610a350b8c72821c359fd1 */

import { ConcreteRequest } from "relay-runtime";
export type BookmarkListingMutationVariables = {
    listingId: string;
    bookmarked: boolean;
};
export type BookmarkListingMutationResponse = {
    readonly bookmarkListing: {
        readonly listing: {
            readonly id: string;
            readonly bookmarked: boolean;
        } | null;
    } | null;
};
export type BookmarkListingMutation = {
    readonly response: BookmarkListingMutationResponse;
    readonly variables: BookmarkListingMutationVariables;
};



/*
mutation BookmarkListingMutation(
  $listingId: ID!
  $bookmarked: Boolean!
) {
  bookmarkListing(input: {listingId: $listingId, bookmarked: $bookmarked}) {
    listing {
      id
      bookmarked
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
    "name": "bookmarked",
    "type": "Boolean!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "bookmarkListing",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "bookmarked",
            "variableName": "bookmarked"
          },
          {
            "kind": "Variable",
            "name": "listingId",
            "variableName": "listingId"
          }
        ]
      }
    ],
    "concreteType": "BookmarkListingPayload",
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
            "kind": "ScalarField",
            "alias": null,
            "name": "bookmarked",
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
    "name": "BookmarkListingMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "BookmarkListingMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "BookmarkListingMutation",
    "id": null,
    "text": "mutation BookmarkListingMutation(\n  $listingId: ID!\n  $bookmarked: Boolean!\n) {\n  bookmarkListing(input: {listingId: $listingId, bookmarked: $bookmarked}) {\n    listing {\n      id\n      bookmarked\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '0090e83ed15420330093f9a6cfa7924f';
export default node;
