/* tslint:disable */
/* eslint-disable */
/* @relayHash 33ad259eed3cd9138204b47fa6848366 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CreateListingTitleQueryVariables = {
    query: string;
};
export type CreateListingTitleQueryResponse = {
    readonly listings: {
        readonly " $fragmentRefs": FragmentRefs<"SuggestionsInput_listings">;
    } | null;
};
export type CreateListingTitleQuery = {
    readonly response: CreateListingTitleQueryResponse;
    readonly variables: CreateListingTitleQueryVariables;
};



/*
query CreateListingTitleQuery(
  $query: String!
) {
  listings(query: $query, limit: 5) {
    ...SuggestionsInput_listings
  }
}

fragment SuggestionsInput_listings on ListingSearchResults {
  results {
    id
    title
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "query",
    "type": "String!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Literal",
    "name": "limit",
    "value": 5
  },
  {
    "kind": "Variable",
    "name": "query",
    "variableName": "query"
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CreateListingTitleQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "listings",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "ListingSearchResults",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "SuggestionsInput_listings",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateListingTitleQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "listings",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "ListingSearchResults",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "results",
            "storageKey": null,
            "args": null,
            "concreteType": "Listing",
            "plural": true,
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
                "name": "title",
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
    "operationKind": "query",
    "name": "CreateListingTitleQuery",
    "id": null,
    "text": "query CreateListingTitleQuery(\n  $query: String!\n) {\n  listings(query: $query, limit: 5) {\n    ...SuggestionsInput_listings\n  }\n}\n\nfragment SuggestionsInput_listings on ListingSearchResults {\n  results {\n    id\n    title\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'f2e3ae6e0b468172d64921bea7a3d7bd';
export default node;
