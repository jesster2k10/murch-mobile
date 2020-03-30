/* tslint:disable */
/* eslint-disable */
/* @relayHash e7bff5491462522d66e51a3a01acb292 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoryPickerContainerQueryVariables = {};
export type CategoryPickerContainerQueryResponse = {
    readonly categories: {
        readonly " $fragmentRefs": FragmentRefs<"CategoriesList_categories">;
    } | null;
};
export type CategoryPickerContainerQuery = {
    readonly response: CategoryPickerContainerQueryResponse;
    readonly variables: CategoryPickerContainerQueryVariables;
};



/*
query CategoryPickerContainerQuery {
  categories(first: 100, where: {parentsOnly: true}) {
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
    "name": "where",
    "value": {
      "parentsOnly": true
    }
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CategoryPickerContainerQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(first:100,where:{\"parentsOnly\":true})",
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
    "name": "CategoryPickerContainerQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(first:100,where:{\"parentsOnly\":true})",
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
    "name": "CategoryPickerContainerQuery",
    "id": null,
    "text": "query CategoryPickerContainerQuery {\n  categories(first: 100, where: {parentsOnly: true}) {\n    ...CategoriesList_categories\n  }\n}\n\nfragment CategoriesList_categories on CategoryConnection {\n  nodes {\n    id\n    name\n    hasSubcategories\n    nestedName\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '500ae8048d56df2fcdf859257fa5fca5';
export default node;
