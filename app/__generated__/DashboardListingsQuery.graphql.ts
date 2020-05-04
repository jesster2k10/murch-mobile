/* tslint:disable */
/* eslint-disable */
/* @relayHash 04663bd8eaaaefe73607aef28723ed6c */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DashboardListingsQueryVariables = {};
export type DashboardListingsQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"DashboardListings_viewer">;
    } | null;
};
export type DashboardListingsQuery = {
    readonly response: DashboardListingsQueryResponse;
    readonly variables: DashboardListingsQueryVariables;
};



/*
query DashboardListingsQuery {
  viewer {
    ...DashboardListings_viewer
    id
  }
}

fragment DashboardListings_viewer on User {
  listings {
    nodes {
      id
      ...ListingCard_listing
    }
  }
  ...ListingCard_viewer
}

fragment ListingCard_listing on Listing {
  id
  media {
    url
  }
  thumbnails: media(variant: small) {
    url
  }
  title
  price {
    cents
    formatted
    free
  }
  compareAtPrice {
    cents
    formatted
    free
  }
  priceVaries
  currency
  updatedAt
  liked
  user {
    id
  }
}

fragment ListingCard_viewer on User {
  id
}
*/

const node: ConcreteRequest = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  }
],
v2 = [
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
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "free",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "DashboardListingsQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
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
            "name": "DashboardListings_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "DashboardListingsQuery",
    "argumentDefinitions": [],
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
            "name": "listings",
            "storageKey": null,
            "args": null,
            "concreteType": "ListingConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "nodes",
                "storageKey": null,
                "args": null,
                "concreteType": "Listing",
                "plural": true,
                "selections": [
                  (v0/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "media",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Attachment",
                    "plural": true,
                    "selections": (v1/*: any*/)
                  },
                  {
                    "kind": "LinkedField",
                    "alias": "thumbnails",
                    "name": "media",
                    "storageKey": "media(variant:\"small\")",
                    "args": [
                      {
                        "kind": "Literal",
                        "name": "variant",
                        "value": "small"
                      }
                    ],
                    "concreteType": "Attachment",
                    "plural": true,
                    "selections": (v1/*: any*/)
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
                    "selections": (v2/*: any*/)
                  },
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "compareAtPrice",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Money",
                    "plural": false,
                    "selections": (v2/*: any*/)
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "priceVaries",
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
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "updatedAt",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "liked",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "user",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "User",
                    "plural": false,
                    "selections": [
                      (v0/*: any*/)
                    ]
                  }
                ]
              }
            ]
          },
          (v0/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "DashboardListingsQuery",
    "id": null,
    "text": "query DashboardListingsQuery {\n  viewer {\n    ...DashboardListings_viewer\n    id\n  }\n}\n\nfragment DashboardListings_viewer on User {\n  listings {\n    nodes {\n      id\n      ...ListingCard_listing\n    }\n  }\n  ...ListingCard_viewer\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price {\n    cents\n    formatted\n    free\n  }\n  compareAtPrice {\n    cents\n    formatted\n    free\n  }\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment ListingCard_viewer on User {\n  id\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '798dbafc61d4f9c41b89a220c8ed4905';
export default node;
