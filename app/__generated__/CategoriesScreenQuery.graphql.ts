/* tslint:disable */
/* eslint-disable */
/* @relayHash e0bd9b6465af0e6187fd245cbb5600fa */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoriesScreenQueryVariables = {};
export type CategoriesScreenQueryResponse = {
    readonly categories: {
        readonly " $fragmentRefs": FragmentRefs<"CategoriesList_categories">;
    } | null;
};
export type CategoriesScreenQuery = {
    readonly response: CategoriesScreenQueryResponse;
    readonly variables: CategoriesScreenQueryVariables;
};



/*
query CategoriesScreenQuery {
  categories(first: 100, parentCategoriesOnly: true) {
    ...CategoriesList_categories
  }
}

fragment CategoriesList_categories on CategoryConnection {
  nodes {
    id
    name
    hasSubcategories
    nestedName
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 100
  },
  {
    "kind": "Literal",
    "name": "parentCategoriesOnly",
    "value": true
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CategoriesScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(first:100,parentCategoriesOnly:true)",
        "args": (v0/*: any*/),
        "concreteType": "CategoryConnection",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "CategoriesList_categories",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CategoriesScreenQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(first:100,parentCategoriesOnly:true)",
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
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "hasSubcategories",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "nestedName",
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
    "name": "CategoriesScreenQuery",
    "id": null,
    "text": "query CategoriesScreenQuery {\n  categories(first: 100, parentCategoriesOnly: true) {\n    ...CategoriesList_categories\n  }\n}\n\nfragment CategoriesList_categories on CategoryConnection {\n  nodes {\n    id\n    name\n    hasSubcategories\n    nestedName\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '737ed9b136a14218cfebddf96850adb1';
export default node;
