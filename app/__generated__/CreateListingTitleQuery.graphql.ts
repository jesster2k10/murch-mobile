/* tslint:disable */
/* eslint-disable */
/* @relayHash 06967dd47989a4fbc4727f19645de939 */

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
  listings(query: $query, first: 5) {
    ...SuggestionsInput_listings
  }
}

fragment SuggestionsInput_listings on ListingConnection {
  results: nodes {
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
    "name": "first",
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
        "concreteType": "ListingConnection",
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
        "concreteType": "ListingConnection",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": "results",
            "name": "nodes",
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
    "text": "query CreateListingTitleQuery(\n  $query: String!\n) {\n  listings(query: $query, first: 5) {\n    ...SuggestionsInput_listings\n  }\n}\n\nfragment SuggestionsInput_listings on ListingConnection {\n  results: nodes {\n    id\n    title\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'eb4b6706673a252e8fe5dd0ef2a8adf1';
export default node;
