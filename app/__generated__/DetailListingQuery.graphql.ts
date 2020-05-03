/* tslint:disable */
/* eslint-disable */
/* @relayHash 4ff79b4f3dc7e868830e34a33157caaf */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListingQueryVariables = {
    listingId: string;
};
export type DetailListingQueryResponse = {
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"DetailListingRelatedItems_listing">;
    } | null;
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"DetailListingRelatedItems_viewer">;
    } | null;
};
export type DetailListingQuery = {
    readonly response: DetailListingQueryResponse;
    readonly variables: DetailListingQueryVariables;
};



/*
query DetailListingQuery(
  $listingId: ID!
) {
  listing: node(id: $listingId) {
    __typename
    ... on Listing {
      ...DetailListingRelatedItems_listing
    }
    id
  }
  viewer {
    ...DetailListingRelatedItems_viewer
    id
  }
}

fragment DetailListingRelatedItems_listing on Listing {
  id
  title
  user {
    name
    username
    id
  }
  shop {
    id
    user {
      name
      username
      id
    }
    listings {
      nodes {
        ...ListingCard_listing
        id
      }
    }
  }
  similarListings {
    nodes {
      ...ListingCard_listing
      id
    }
  }
}

fragment DetailListingRelatedItems_viewer on User {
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
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "listingId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "listingId"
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
  "name": "title",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "user",
  "storageKey": null,
  "args": null,
  "concreteType": "User",
  "plural": false,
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
      "name": "username",
      "args": null,
      "storageKey": null
    },
    (v2/*: any*/)
  ]
},
v5 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  }
],
v6 = [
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
],
v7 = [
  (v2/*: any*/)
],
v8 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "nodes",
    "storageKey": null,
    "args": null,
    "concreteType": "Listing",
    "plural": true,
    "selections": [
      (v2/*: any*/),
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "media",
        "storageKey": null,
        "args": null,
        "concreteType": "Attachment",
        "plural": true,
        "selections": (v5/*: any*/)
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
        "selections": (v5/*: any*/)
      },
      (v3/*: any*/),
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "price",
        "storageKey": null,
        "args": null,
        "concreteType": "Money",
        "plural": false,
        "selections": (v6/*: any*/)
      },
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "compareAtPrice",
        "storageKey": null,
        "args": null,
        "concreteType": "Money",
        "plural": false,
        "selections": (v6/*: any*/)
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
        "selections": (v7/*: any*/)
      }
    ]
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "DetailListingQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "listing",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "InlineFragment",
            "type": "Listing",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "DetailListingRelatedItems_listing",
                "args": null
              }
            ]
          }
        ]
      },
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
            "name": "DetailListingRelatedItems_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "DetailListingQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "listing",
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
            "type": "Listing",
            "selections": [
              (v3/*: any*/),
              (v4/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "shop",
                "storageKey": null,
                "args": null,
                "concreteType": "Shop",
                "plural": false,
                "selections": [
                  (v2/*: any*/),
                  (v4/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listings",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "ListingConnection",
                    "plural": false,
                    "selections": (v8/*: any*/)
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "similarListings",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingConnection",
                "plural": false,
                "selections": (v8/*: any*/)
              }
            ]
          }
        ]
      },
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": (v7/*: any*/)
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "DetailListingQuery",
    "id": null,
    "text": "query DetailListingQuery(\n  $listingId: ID!\n) {\n  listing: node(id: $listingId) {\n    __typename\n    ... on Listing {\n      ...DetailListingRelatedItems_listing\n    }\n    id\n  }\n  viewer {\n    ...DetailListingRelatedItems_viewer\n    id\n  }\n}\n\nfragment DetailListingRelatedItems_listing on Listing {\n  id\n  title\n  user {\n    name\n    username\n    id\n  }\n  shop {\n    id\n    user {\n      name\n      username\n      id\n    }\n    listings {\n      nodes {\n        ...ListingCard_listing\n        id\n      }\n    }\n  }\n  similarListings {\n    nodes {\n      ...ListingCard_listing\n      id\n    }\n  }\n}\n\nfragment DetailListingRelatedItems_viewer on User {\n  ...ListingCard_viewer\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price {\n    cents\n    formatted\n    free\n  }\n  compareAtPrice {\n    cents\n    formatted\n    free\n  }\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment ListingCard_viewer on User {\n  id\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '43e1d50f4ce8aedf939fec99235998d6';
export default node;
