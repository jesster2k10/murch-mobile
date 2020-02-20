/* tslint:disable */
/* eslint-disable */
/* @relayHash 0130c36c5c6b0cf2bce7cb40fba3ae39 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ExploreHeaderCategoriesQueryVariables = {};
export type ExploreHeaderCategoriesQueryResponse = {
    readonly categories: {
        readonly " $fragmentRefs": FragmentRefs<"ExploreCategories_categories">;
    } | null;
};
export type ExploreHeaderCategoriesQuery = {
    readonly response: ExploreHeaderCategoriesQueryResponse;
    readonly variables: ExploreHeaderCategoriesQueryVariables;
};



/*
query ExploreHeaderCategoriesQuery {
  categories(first: 100) {
    ...ExploreCategories_categories
  }
}

fragment ExploreCategories_categories on CategoryConnection {
  nodes {
    id
    name
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 100
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ExploreHeaderCategoriesQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(first:100)",
        "args": (v0/*: any*/),
        "concreteType": "CategoryConnection",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "ExploreCategories_categories",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ExploreHeaderCategoriesQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(first:100)",
        "args": (v0/*: any*/),
        "concreteType": "CategoryConnection",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "nodes",
            "storageKey": null,
            "args": null,
            "concreteType": "Category",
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
                "name": "name",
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
    "name": "ExploreHeaderCategoriesQuery",
    "id": null,
    "text": "query ExploreHeaderCategoriesQuery {\n  categories(first: 100) {\n    ...ExploreCategories_categories\n  }\n}\n\nfragment ExploreCategories_categories on CategoryConnection {\n  nodes {\n    id\n    name\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'a48e5afa3c2ef2bbc5d398e6516e4dd5';
export default node;
