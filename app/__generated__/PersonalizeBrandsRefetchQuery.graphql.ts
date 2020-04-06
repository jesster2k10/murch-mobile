/* tslint:disable */
/* eslint-disable */
/* @relayHash 13f8dc4a260c5c8f86463492d3602c16 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type PersonalizeBrandsRefetchQueryVariables = {
    random?: boolean | null;
    count: number;
};
export type PersonalizeBrandsRefetchQueryResponse = {
    readonly " $fragmentRefs": FragmentRefs<"PersonalizeBrands_query">;
};
export type PersonalizeBrandsRefetchQuery = {
    readonly response: PersonalizeBrandsRefetchQueryResponse;
    readonly variables: PersonalizeBrandsRefetchQueryVariables;
};



/*
query PersonalizeBrandsRefetchQuery(
  $random: Boolean
  $count: Int!
) {
  ...PersonalizeBrands_query_M19Dw
}

fragment PersonalizeBrands_query_M19Dw on Query {
  brands(random: $random, first: $count, query: "*") {
    edges {
      node {
        id
        name
      }
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "random",
    "type": "Boolean",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "count",
    "type": "Int!",
    "defaultValue": null
  }
],
v1 = {
  "kind": "Variable",
  "name": "random",
  "variableName": "random"
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "PersonalizeBrandsRefetchQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "FragmentSpread",
        "name": "PersonalizeBrands_query",
        "args": [
          {
            "kind": "Variable",
            "name": "count",
            "variableName": "count"
          },
          (v1/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "PersonalizeBrandsRefetchQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "brands",
        "storageKey": null,
        "args": [
          {
            "kind": "Variable",
            "name": "first",
            "variableName": "count"
          },
          {
            "kind": "Literal",
            "name": "query",
            "value": "*"
          },
          (v1/*: any*/)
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
    "name": "PersonalizeBrandsRefetchQuery",
    "id": null,
    "text": "query PersonalizeBrandsRefetchQuery(\n  $random: Boolean\n  $count: Int!\n) {\n  ...PersonalizeBrands_query_M19Dw\n}\n\nfragment PersonalizeBrands_query_M19Dw on Query {\n  brands(random: $random, first: $count, query: \"*\") {\n    edges {\n      node {\n        id\n        name\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '39e0f6ce0501fda0812501d8148e4dd6';
export default node;
