/* tslint:disable */
/* eslint-disable */
/* @relayHash fdf59ad44ee159bc6e24b4fdf6bdafd2 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailOfferScreenQueryVariables = {
    offerId: string;
};
export type DetailOfferScreenQueryResponse = {
    readonly offer: {
        readonly " $fragmentRefs": FragmentRefs<"Offer_offer">;
    } | null;
};
export type DetailOfferScreenQuery = {
    readonly response: DetailOfferScreenQueryResponse;
    readonly variables: DetailOfferScreenQueryVariables;
};



/*
query DetailOfferScreenQuery(
  $offerId: ID!
) {
  offer: node(id: $offerId) {
    __typename
    ... on Offer {
      ...Offer_offer
    }
    id
  }
}

fragment Offer_offer on Offer {
  id
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "offerId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "offerId"
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "DetailOfferScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "offer",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "InlineFragment",
            "type": "Offer",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "Offer_offer",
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
    "name": "DetailOfferScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "offer",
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
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "id",
            "args": null,
            "storageKey": null
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "DetailOfferScreenQuery",
    "id": null,
    "text": "query DetailOfferScreenQuery(\n  $offerId: ID!\n) {\n  offer: node(id: $offerId) {\n    __typename\n    ... on Offer {\n      ...Offer_offer\n    }\n    id\n  }\n}\n\nfragment Offer_offer on Offer {\n  id\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '0eba423d88c27245c2405bc917280b34';
export default node;
