/* tslint:disable */
/* eslint-disable */
/* @relayHash 0cef17844f44c0757c775411ca4a4e8c */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type BrandsRefetchQueryVariables = {};
export type BrandsRefetchQueryResponse = {
    readonly brands: {
        readonly " $fragmentRefs": FragmentRefs<"Brands_brands">;
    } | null;
};
export type BrandsRefetchQuery = {
    readonly response: BrandsRefetchQueryResponse;
    readonly variables: BrandsRefetchQueryVariables;
};



/*
query BrandsRefetchQuery {
  brands(query: "*", random: true) {
    ...Brands_brands
  }
}

fragment Brands_brands on BrandConnection {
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
    "name": "query",
    "value": "*"
  },
  {
    "kind": "Literal",
    "name": "random",
    "value": true
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "BrandsRefetchQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "brands",
        "storageKey": "brands(query:\"*\",random:true)",
        "args": (v0/*: any*/),
        "concreteType": "BrandConnection",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "Brands_brands",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "BrandsRefetchQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "brands",
        "storageKey": "brands(query:\"*\",random:true)",
        "args": (v0/*: any*/),
        "concreteType": "BrandConnection",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "nodes",
            "storageKey": null,
            "args": null,
            "concreteType": "Brand",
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
    "name": "BrandsRefetchQuery",
    "id": null,
    "text": "query BrandsRefetchQuery {\n  brands(query: \"*\", random: true) {\n    ...Brands_brands\n  }\n}\n\nfragment Brands_brands on BrandConnection {\n  nodes {\n    id\n    name\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'd3284c7c5c4d7ab09e354424b8b11710';
export default node;
