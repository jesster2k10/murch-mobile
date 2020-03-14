/* tslint:disable */
/* eslint-disable */
/* @relayHash 5810ec2fa037b9e102f459049d16069e */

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
    "name": "CategoryPickerContainerQuery",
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
    "name": "CategoryPickerContainerQuery",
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
    "name": "CategoryPickerContainerQuery",
    "id": null,
    "text": "query CategoryPickerContainerQuery {\n  categories(first: 100, parentCategoriesOnly: true) {\n    ...CategoriesList_categories\n  }\n}\n\nfragment CategoriesList_categories on CategoryConnection {\n  nodes {\n    id\n    name\n    hasSubcategories\n    nestedName\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '08fbdc02d145f27fe89384f1e11dd74b';
export default node;
