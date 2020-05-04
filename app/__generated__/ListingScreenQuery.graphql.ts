/* tslint:disable */
/* eslint-disable */
/* @relayHash 3bb900c520f8b501b6107550793116bb */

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
  avatar {
    url
    dominantColor
  }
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
  price {
    cents
    formatted
  }
  currency
  compareAtPrice {
    cents
    formatted
  }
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
  acceptsOffers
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
  ...DetailListingShop_listing
  ...DetailListingFooter_listing
  ...ListingItemMedia_listing
}

fragment DetailListing_viewer on User {
  id
  ...ListingCard_viewer
}

fragment ListingCard_viewer on User {
  id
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
  "name": "url",
  "args": null,
  "storageKey": null
},
v4 = [
  (v3/*: any*/),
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
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v6 = [
  (v2/*: any*/),
  (v5/*: any*/)
],
v7 = [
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
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "title",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "bookmarked",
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
                "selections": (v4/*: any*/)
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
                  (v5/*: any*/),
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
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "avatar",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Attachment",
                    "plural": false,
                    "selections": [
                      (v3/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "dominantColor",
                        "args": null,
                        "storageKey": null
                      }
                    ]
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
                "selections": (v6/*: any*/)
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "categories",
                "storageKey": null,
                "args": null,
                "concreteType": "Category",
                "plural": true,
                "selections": (v6/*: any*/)
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "price",
                "storageKey": null,
                "args": null,
                "concreteType": "Money",
                "plural": false,
                "selections": (v7/*: any*/)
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
                "name": "compareAtPrice",
                "storageKey": null,
                "args": null,
                "concreteType": "Money",
                "plural": false,
                "selections": (v7/*: any*/)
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
                "kind": "ScalarField",
                "alias": null,
                "name": "soldOut",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "acceptsOffers",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": "thumbs",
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
                "selections": (v4/*: any*/)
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
    "text": "query ListingScreenQuery(\n  $listingId: ID!\n) {\n  node(id: $listingId) {\n    __typename\n    ... on Listing {\n      ...DetailListing_listing\n    }\n    id\n  }\n  viewer {\n    ...DetailListing_viewer\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment DetailListingActions_listing on Listing {\n  id\n  bookmarked\n  liked\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  user {\n    id\n  }\n}\n\nfragment DetailListingDescription_listing on Listing {\n  id\n  title\n  brand {\n    id\n    name\n  }\n  categories {\n    id\n    name\n  }\n  price {\n    cents\n    formatted\n  }\n  currency\n  compareAtPrice {\n    cents\n    formatted\n  }\n  priceVaries\n  description\n  createdAt\n  tags\n}\n\nfragment DetailListingFooter_listing on Listing {\n  user {\n    id\n  }\n  soldOut\n  acceptsOffers\n}\n\nfragment DetailListingShop_listing on Listing {\n  id\n  user {\n    id\n    name\n    username\n    listingsCount\n    follows\n    ...Avatar_user\n  }\n}\n\nfragment DetailListing_listing on Listing {\n  id\n  title\n  ...DetailListingActions_listing\n  ...DetailListingDescription_listing\n  ...DetailListingShop_listing\n  ...DetailListingFooter_listing\n  ...ListingItemMedia_listing\n}\n\nfragment DetailListing_viewer on User {\n  id\n  ...ListingCard_viewer\n}\n\nfragment ListingCard_viewer on User {\n  id\n}\n\nfragment ListingItemMedia_listing on Listing {\n  id\n  thumbs: media(variant: small) {\n    url\n    type\n    position\n  }\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  liked\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'b5fda55eb0f4ccefdf9f814e35ff2fbf';
export default node;
