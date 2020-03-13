/* tslint:disable */
/* eslint-disable */
/* @relayHash a403a411f7c8035a9c29ccaa798cd662 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type TitleSuggestionsQueryVariables = {
    query: string;
};
export type TitleSuggestionsQueryResponse = {
    readonly listings: {
        readonly " $fragmentRefs": FragmentRefs<"SuggestionsInput_listings">;
    } | null;
};
export type TitleSuggestionsQuery = {
    readonly response: TitleSuggestionsQueryResponse;
    readonly variables: TitleSuggestionsQueryVariables;
};



/*
query TitleSuggestionsQuery(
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
    "name": "TitleSuggestionsQuery",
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
    "name": "TitleSuggestionsQuery",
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
    "name": "TitleSuggestionsQuery",
    "id": null,
    "text": "query TitleSuggestionsQuery(\n  $query: String!\n) {\n  listings(query: $query, limit: 5) {\n    ...SuggestionsInput_listings\n  }\n}\n\nfragment SuggestionsInput_listings on ListingSearchResults {\n  results {\n    id\n    title\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'dd3fcbbec4f036b2af269d035767573a';
export default node;
