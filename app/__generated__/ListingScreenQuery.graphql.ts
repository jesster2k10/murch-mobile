/* tslint:disable */
/* eslint-disable */
/* @relayHash 03b1eab96f13564766166ba0367622b9 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingScreenQueryVariables = {
    listingId: string;
};
export type ListingScreenQueryResponse = {
    readonly node: {
        readonly " $fragmentRefs": FragmentRefs<"DetailListing_listing">;
    } | null;
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"DetailListing_viewer">;
    } | null;
};
export type ListingScreenQuery = {
    readonly response: ListingScreenQueryResponse;
    readonly variables: ListingScreenQueryVariables;
};



/*
query ListingScreenQuery(
  $listingId: ID!
) {
  node(id: $listingId) {
    __typename
    ... on Listing {
      ...DetailListing_listing
    }
    id
  }
  viewer {
    ...DetailListing_viewer
    id
  }
}

fragment Avatar_user on User {
  avatar
}

fragment DetailListingActions_listing on Listing {
  id
  bookmarked
  liked
  media(variant: large) {
    url
    type
    position
  }
  user {
    id
  }
}

fragment DetailListingDescription_listing on Listing {
  id
  title
  brand {
    id
    name
  }
  categories {
    id
    name
  }
  price
  currency
  compareAtPrice
  priceVaries
  description
  createdAt
  tags
}

fragment DetailListingFooter_listing on Listing {
  user {
    id
  }
  soldOut
}

fragment DetailListingRelatedItems_listing on Listing {
  id
  user {
    name
    username
    id
  }
  shop {
    listings(first: 25) {
      nodes {
        ...ListingCard_listing
        id
      }
    }
    id
  }
  similarListings(first: 25) {
    nodes {
      ...ListingCard_listing
      id
    }
  }
}

fragment DetailListingShop_listing on Listing {
  id
  user {
    id
    name
    username
    listingsCount
    follows
    ...Avatar_user
  }
}

fragment DetailListing_listing on Listing {
  id
  title
  ...DetailListingActions_listing
  ...DetailListingDescription_listing
  ...DetailListingRelatedItems_listing
  ...DetailListingShop_listing
  ...DetailListingFooter_listing
  ...ListingItemMedia_listing
}

fragment DetailListing_viewer on User {
  id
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
  price
  compareAtPrice
  priceVaries
  currency
  updatedAt
  liked
}

fragment ListingItemMedia_listing on Listing {
  id
  thumbs: media(variant: small) {
    url
    type
    position
  }
  media(variant: large) {
    url
    type
    position
  }
  liked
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
  "kind": "ScalarField",
  "alias": null,
  "name": "liked",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
},
v6 = [
  (v5/*: any*/),
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "type",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "position",
    "args": null,
    "storageKey": null
  }
],
v7 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v8 = [
  (v2/*: any*/),
  (v7/*: any*/)
],
v9 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "price",
  "args": null,
  "storageKey": null
},
v10 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "currency",
  "args": null,
  "storageKey": null
},
v11 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "compareAtPrice",
  "args": null,
  "storageKey": null
},
v12 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "priceVaries",
  "args": null,
  "storageKey": null
},
v13 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 25
  }
],
v14 = [
  (v5/*: any*/)
],
v15 = [
  {
    "kind": "Literal",
    "name": "variant",
    "value": "small"
  }
],
v16 = [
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
        "selections": (v14/*: any*/)
      },
      {
        "kind": "LinkedField",
        "alias": "thumbnails",
        "name": "media",
        "storageKey": "media(variant:\"small\")",
        "args": (v15/*: any*/),
        "concreteType": "Attachment",
        "plural": true,
        "selections": (v14/*: any*/)
      },
      (v3/*: any*/),
      (v9/*: any*/),
      (v11/*: any*/),
      (v12/*: any*/),
      (v10/*: any*/),
      {
        "kind": "ScalarField",
        "alias": null,
        "name": "updatedAt",
        "args": null,
        "storageKey": null
      },
      (v4/*: any*/)
    ]
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ListingScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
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
                "name": "DetailListing_listing",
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
            "name": "DetailListing_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ListingScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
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
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "bookmarked",
                "args": null,
                "storageKey": null
              },
              (v4/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "media",
                "storageKey": "media(variant:\"large\")",
                "args": [
                  {
                    "kind": "Literal",
                    "name": "variant",
                    "value": "large"
                  }
                ],
                "concreteType": "Attachment",
                "plural": true,
                "selections": (v6/*: any*/)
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
                  (v2/*: any*/),
                  (v7/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "username",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "listingsCount",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "follows",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "avatar",
                    "args": null,
                    "storageKey": null
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "brand",
                "storageKey": null,
                "args": null,
                "concreteType": "Brand",
                "plural": false,
                "selections": (v8/*: any*/)
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "categories",
                "storageKey": null,
                "args": null,
                "concreteType": "Category",
                "plural": true,
                "selections": (v8/*: any*/)
              },
              (v9/*: any*/),
              (v10/*: any*/),
              (v11/*: any*/),
              (v12/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "description",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "createdAt",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "tags",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "shop",
                "storageKey": null,
                "args": null,
                "concreteType": "Shop",
                "plural": false,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listings",
                    "storageKey": "listings(first:25)",
                    "args": (v13/*: any*/),
                    "concreteType": "ListingConnection",
                    "plural": false,
                    "selections": (v16/*: any*/)
                  },
                  (v2/*: any*/)
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "similarListings",
                "storageKey": "similarListings(first:25)",
                "args": (v13/*: any*/),
                "concreteType": "ListingConnection",
                "plural": false,
                "selections": (v16/*: any*/)
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "soldOut",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": "thumbs",
                "name": "media",
                "storageKey": "media(variant:\"small\")",
                "args": (v15/*: any*/),
                "concreteType": "Attachment",
                "plural": true,
                "selections": (v6/*: any*/)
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
          (v2/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "ListingScreenQuery",
    "id": null,
    "text": "query ListingScreenQuery(\n  $listingId: ID!\n) {\n  node(id: $listingId) {\n    __typename\n    ... on Listing {\n      ...DetailListing_listing\n    }\n    id\n  }\n  viewer {\n    ...DetailListing_viewer\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar\n}\n\nfragment DetailListingActions_listing on Listing {\n  id\n  bookmarked\n  liked\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  user {\n    id\n  }\n}\n\nfragment DetailListingDescription_listing on Listing {\n  id\n  title\n  brand {\n    id\n    name\n  }\n  categories {\n    id\n    name\n  }\n  price\n  currency\n  compareAtPrice\n  priceVaries\n  description\n  createdAt\n  tags\n}\n\nfragment DetailListingFooter_listing on Listing {\n  user {\n    id\n  }\n  soldOut\n}\n\nfragment DetailListingRelatedItems_listing on Listing {\n  id\n  user {\n    name\n    username\n    id\n  }\n  shop {\n    listings(first: 25) {\n      nodes {\n        ...ListingCard_listing\n        id\n      }\n    }\n    id\n  }\n  similarListings(first: 25) {\n    nodes {\n      ...ListingCard_listing\n      id\n    }\n  }\n}\n\nfragment DetailListingShop_listing on Listing {\n  id\n  user {\n    id\n    name\n    username\n    listingsCount\n    follows\n    ...Avatar_user\n  }\n}\n\nfragment DetailListing_listing on Listing {\n  id\n  title\n  ...DetailListingActions_listing\n  ...DetailListingDescription_listing\n  ...DetailListingRelatedItems_listing\n  ...DetailListingShop_listing\n  ...DetailListingFooter_listing\n  ...ListingItemMedia_listing\n}\n\nfragment DetailListing_viewer on User {\n  id\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price\n  compareAtPrice\n  priceVaries\n  currency\n  updatedAt\n  liked\n}\n\nfragment ListingItemMedia_listing on Listing {\n  id\n  thumbs: media(variant: small) {\n    url\n    type\n    position\n  }\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  liked\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'b5fda55eb0f4ccefdf9f814e35ff2fbf';
export default node;
