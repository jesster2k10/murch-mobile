/* tslint:disable */
/* eslint-disable */
/* @relayHash d4baf33f3da5a144d0abbb5681bc934f */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoryPickerScreenQueryVariables = {};
export type CategoryPickerScreenQueryResponse = {
    readonly categories: {
        readonly " $fragmentRefs": FragmentRefs<"Categories_categories">;
    } | null;
};
export type CategoryPickerScreenQuery = {
    readonly response: CategoryPickerScreenQueryResponse;
    readonly variables: CategoryPickerScreenQueryVariables;
};



/*
query CategoryPickerScreenQuery {
  categories(where: {parentsOnly: true}) {
    ...Categories_categories
  }
}

fragment Categories_categories on CategoryConnection {
  nodes {
    ...CategoryTag_category
    id
  }
}

fragment CategoryTag_category on Category {
  id
  name
  hasSubcategories
  iconName
  iconType
  subcategories {
    nodes {
      id
      name
      hasSubcategories
      iconName
      iconType
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "Literal",
    "name": "where",
    "value": {
      "parentsOnly": true
    }
  }
],
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "hasSubcategories",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "iconName",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "iconType",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CategoryPickerScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(where:{\"parentsOnly\":true})",
        "args": (v0/*: any*/),
        "concreteType": "CategoryConnection",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "Categories_categories",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CategoryPickerScreenQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "categories",
        "storageKey": "categories(where:{\"parentsOnly\":true})",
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
              (v1/*: any*/),
              (v2/*: any*/),
              (v3/*: any*/),
              (v4/*: any*/),
              (v5/*: any*/),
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
                      (v1/*: any*/),
                      (v2/*: any*/),
                      (v3/*: any*/),
                      (v4/*: any*/),
                      (v5/*: any*/)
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
    "name": "CategoryPickerScreenQuery",
    "id": null,
    "text": "query CategoryPickerScreenQuery {\n  categories(where: {parentsOnly: true}) {\n    ...Categories_categories\n  }\n}\n\nfragment Categories_categories on CategoryConnection {\n  nodes {\n    ...CategoryTag_category\n    id\n  }\n}\n\nfragment CategoryTag_category on Category {\n  id\n  name\n  hasSubcategories\n  iconName\n  iconType\n  subcategories {\n    nodes {\n      id\n      name\n      hasSubcategories\n      iconName\n      iconType\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'd411c3491ffda51cfc273629cc2d6395';
export default node;
