/* tslint:disable */
/* eslint-disable */
/* @relayHash 4debcd7a5b662736f94fb5975bc132f3 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoryScreenQueryVariables = {
    categoryId: string;
};
export type CategoryScreenQueryResponse = {
    readonly category: {
        readonly " $fragmentRefs": FragmentRefs<"Category_category">;
    } | null;
};
export type CategoryScreenQuery = {
    readonly response: CategoryScreenQueryResponse;
    readonly variables: CategoryScreenQueryVariables;
};



/*
query CategoryScreenQuery(
  $categoryId: ID!
) {
  category: node(id: $categoryId) {
    __typename
    ... on Category {
      ...Category_category
    }
    id
  }
}

fragment Category_category on Category {
  id
  name
  nestedName
  subcategories {
    nodes {
      id
      name
      hasSubcategories
      nestedName
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "categoryId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "categoryId"
  }
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "nestedName",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CategoryScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "category",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "InlineFragment",
            "type": "Category",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "Category_category",
                "args": null
              }
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CategoryScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "category",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "__typename",
            "args": null,
            "storageKey": null
          },
          (v2/*: any*/),
          {
            "kind": "InlineFragment",
            "type": "Category",
            "selections": [
              (v3/*: any*/),
              (v4/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "subcategories",
                "storageKey": null,
                "args": null,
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
                      (v2/*: any*/),
                      (v3/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "hasSubcategories",
                        "args": null,
                        "storageKey": null
                      },
                      (v4/*: any*/)
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "CategoryScreenQuery",
    "id": null,
    "text": "query CategoryScreenQuery(\n  $categoryId: ID!\n) {\n  category: node(id: $categoryId) {\n    __typename\n    ... on Category {\n      ...Category_category\n    }\n    id\n  }\n}\n\nfragment Category_category on Category {\n  id\n  name\n  nestedName\n  subcategories {\n    nodes {\n      id\n      name\n      hasSubcategories\n      nestedName\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'c37ec21fec4b8b90a7d7c6a4ffff2bda';
export default node;
