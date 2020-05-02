/* tslint:disable */
/* eslint-disable */
/* @relayHash 0c341d314c68579cf2222d40f1b95585 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type EditVariantScreenQueryVariables = {
    variantId: string;
};
export type EditVariantScreenQueryResponse = {
    readonly variant: {
        readonly " $fragmentRefs": FragmentRefs<"EditVariant_variant">;
    } | null;
};
export type EditVariantScreenQuery = {
    readonly response: EditVariantScreenQueryResponse;
    readonly variables: EditVariantScreenQueryVariables;
};



/*
query EditVariantScreenQuery(
  $variantId: ID!
) {
  variant: node(id: $variantId) {
    __typename
    ...EditVariant_variant
    id
  }
}

fragment EditVariant_variant on ListingVariant {
  id
  variantId: id
  title
  price {
    cents
    formatted
  }
  compareAtPrice {
    cents
    formatted
  }
  inventory
  grams
  option1
  option2
  option3
  currency
  listing {
    options {
      name
      values
      id
    }
    id
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "variantId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "variantId"
  }
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v3 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "cents",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "formatted",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "EditVariantScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "variant",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "EditVariant_variant",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "EditVariantScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "variant",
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
            "type": "ListingVariant",
            "selections": [
              {
                "kind": "ScalarField",
                "alias": "variantId",
                "name": "id",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "title",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "price",
                "storageKey": null,
                "args": null,
                "concreteType": "Money",
                "plural": false,
                "selections": (v3/*: any*/)
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "compareAtPrice",
                "storageKey": null,
                "args": null,
                "concreteType": "Money",
                "plural": false,
                "selections": (v3/*: any*/)
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "inventory",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "grams",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "option1",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "option2",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "option3",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "currency",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "listing",
                "storageKey": null,
                "args": null,
                "concreteType": "Listing",
                "plural": false,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "options",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "ListingOption",
                    "plural": true,
                    "selections": [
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
                        "name": "values",
                        "args": null,
                        "storageKey": null
                      },
                      (v2/*: any*/)
                    ]
                  },
                  (v2/*: any*/)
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
    "name": "EditVariantScreenQuery",
    "id": null,
    "text": "query EditVariantScreenQuery(\n  $variantId: ID!\n) {\n  variant: node(id: $variantId) {\n    __typename\n    ...EditVariant_variant\n    id\n  }\n}\n\nfragment EditVariant_variant on ListingVariant {\n  id\n  variantId: id\n  title\n  price {\n    cents\n    formatted\n  }\n  compareAtPrice {\n    cents\n    formatted\n  }\n  inventory\n  grams\n  option1\n  option2\n  option3\n  currency\n  listing {\n    options {\n      name\n      values\n      id\n    }\n    id\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '7b21db2467336a9e054da05f38b72118';
export default node;
