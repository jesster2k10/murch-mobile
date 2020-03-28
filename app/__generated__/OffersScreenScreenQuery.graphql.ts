/* tslint:disable */
/* eslint-disable */
/* @relayHash 7b208eca9915d73706bf2ea31beb179a */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type OfferFilter = "ALL" | "RECEIVED" | "SENT" | "%future added value";
export type OffersScreenScreenQueryVariables = {
    filter?: OfferFilter | null;
};
export type OffersScreenScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"OfferList_viewer">;
    } | null;
};
export type OffersScreenScreenQuery = {
    readonly response: OffersScreenScreenQueryResponse;
    readonly variables: OffersScreenScreenQueryVariables;
};



/*
query OffersScreenScreenQuery(
  $filter: OfferFilter
) {
  viewer {
    ...OfferList_viewer_Vt7Yj
    id
  }
}

fragment OfferListItem_offer on Offer {
  id
}

fragment OfferList_viewer_Vt7Yj on User {
  offers(first: 10, filter: $filter) {
    edges {
      node {
        ...OfferListItem_offer
        id
        __typename
      }
      cursor
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "filter",
    "type": "OfferFilter",
    "defaultValue": null
  }
],
v1 = {
  "kind": "Variable",
  "name": "filter",
  "variableName": "filter"
},
v2 = [
  (v1/*: any*/),
  {
    "kind": "Literal",
    "name": "first",
    "value": 10
  }
],
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "OffersScreenScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "OfferList_viewer",
            "args": [
              (v1/*: any*/)
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "OffersScreenScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "offers",
            "storageKey": null,
            "args": (v2/*: any*/),
            "concreteType": "OfferConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "edges",
                "storageKey": null,
                "args": null,
                "concreteType": "OfferEdge",
                "plural": true,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "node",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Offer",
                    "plural": false,
                    "selections": [
                      (v3/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "__typename",
                        "args": null,
                        "storageKey": null
                      }
                    ]
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "cursor",
                    "args": null,
                    "storageKey": null
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "pageInfo",
                "storageKey": null,
                "args": null,
                "concreteType": "PageInfo",
                "plural": false,
                "selections": [
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "endCursor",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "hasNextPage",
                    "args": null,
                    "storageKey": null
                  }
                ]
              }
            ]
          },
          {
            "kind": "LinkedHandle",
            "alias": null,
            "name": "offers",
            "args": (v2/*: any*/),
            "handle": "connection",
            "key": "OfferList_offers",
            "filters": [
              "filter"
            ]
          },
          (v3/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "OffersScreenScreenQuery",
    "id": null,
    "text": "query OffersScreenScreenQuery(\n  $filter: OfferFilter\n) {\n  viewer {\n    ...OfferList_viewer_Vt7Yj\n    id\n  }\n}\n\nfragment OfferListItem_offer on Offer {\n  id\n}\n\nfragment OfferList_viewer_Vt7Yj on User {\n  offers(first: 10, filter: $filter) {\n    edges {\n      node {\n        ...OfferListItem_offer\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'c66ad178716752cdf9a6e87836964981';
export default node;
