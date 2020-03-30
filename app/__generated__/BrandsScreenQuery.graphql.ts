/* tslint:disable */
/* eslint-disable */
/* @relayHash d238cc12740b1deb1bd7cd2ff1fb6282 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type BrandsScreenQueryVariables = {};
export type BrandsScreenQueryResponse = {
    readonly brands: {
        readonly " $fragmentRefs": FragmentRefs<"Brands_brands">;
    } | null;
};
export type BrandsScreenQuery = {
    readonly response: BrandsScreenQueryResponse;
    readonly variables: BrandsScreenQueryVariables;
};



/*
query BrandsScreenQuery {
  brands(query: "*", random: false, first: 30) {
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
    "name": "first",
    "value": 30
  },
  {
    "kind": "Literal",
    "name": "query",
    "value": "*"
  },
  {
    "kind": "Literal",
    "name": "random",
    "value": false
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "BrandsScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "brands",
        "storageKey": "brands(first:30,query:\"*\",random:false)",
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
    "name": "BrandsScreenQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "brands",
        "storageKey": "brands(first:30,query:\"*\",random:false)",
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
    "name": "BrandsScreenQuery",
    "id": null,
    "text": "query BrandsScreenQuery {\n  brands(query: \"*\", random: false, first: 30) {\n    ...Brands_brands\n  }\n}\n\nfragment Brands_brands on BrandConnection {\n  nodes {\n    id\n    name\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '7be5f7b132566071b89fcf4c80d33fe3';
export default node;
