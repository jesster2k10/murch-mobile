/* tslint:disable */
/* eslint-disable */
/* @relayHash c797ab03743179532a742a328cd1c43f */

import { ConcreteRequest } from "relay-runtime";
export type BookmarkListingMutationVariables = {
    listingId: string;
    bookmarked: boolean;
};
export type BookmarkListingMutationResponse = {
    readonly bookmarkListing: {
        readonly listing: {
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
      bookmarked
      id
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
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "bookmarked",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "BookmarkListingMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "bookmarkListing",
        "storageKey": null,
        "args": (v1/*: any*/),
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
              (v2/*: any*/)
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "BookmarkListingMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "bookmarkListing",
        "storageKey": null,
        "args": (v1/*: any*/),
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
              (v2/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "id",
                "args": null,
                "storageKey": null
              }
            ]
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "BookmarkListingMutation",
    "id": null,
    "text": "mutation BookmarkListingMutation(\n  $listingId: ID!\n  $bookmarked: Boolean!\n) {\n  bookmarkListing(input: {listingId: $listingId, bookmarked: $bookmarked}) {\n    listing {\n      bookmarked\n      id\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '9d3ab02966646f7ac8afdedf0c684163';
export default node;
