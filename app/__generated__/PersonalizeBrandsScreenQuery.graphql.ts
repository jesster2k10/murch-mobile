/* tslint:disable */
/* eslint-disable */
/* @relayHash 099b6c1c4bf482b612190ce133c8ff19 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type PersonalizeBrandsScreenQueryVariables = {};
export type PersonalizeBrandsScreenQueryResponse = {
    readonly " $fragmentRefs": FragmentRefs<"PersonalizeBrands_query">;
};
export type PersonalizeBrandsScreenQuery = {
    readonly response: PersonalizeBrandsScreenQueryResponse;
    readonly variables: PersonalizeBrandsScreenQueryVariables;
};



/*
query PersonalizeBrandsScreenQuery {
  ...PersonalizeBrands_query
}

fragment PersonalizeBrands_query on Query {
  brands(random: false, first: 15, query: "*") {
    edges {
      node {
        id
        name
      }
    }
  }
}
*/

const node: ConcreteRequest = {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "PersonalizeBrandsScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "FragmentSpread",
        "name": "PersonalizeBrands_query",
        "args": null
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "PersonalizeBrandsScreenQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "brands",
        "storageKey": "brands(first:15,query:\"*\",random:false)",
        "args": [
          {
            "kind": "Literal",
            "name": "first",
            "value": 15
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
        ],
        "concreteType": "BrandConnection",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "edges",
            "storageKey": null,
            "args": null,
            "concreteType": "BrandEdge",
            "plural": true,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "node",
                "storageKey": null,
                "args": null,
                "concreteType": "Brand",
                "plural": false,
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
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "PersonalizeBrandsScreenQuery",
    "id": null,
    "text": "query PersonalizeBrandsScreenQuery {\n  ...PersonalizeBrands_query\n}\n\nfragment PersonalizeBrands_query on Query {\n  brands(random: false, first: 15, query: \"*\") {\n    edges {\n      node {\n        id\n        name\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
(node as any).hash = 'da46c9a0f226a780323db5a9c26327fd';
export default node;
