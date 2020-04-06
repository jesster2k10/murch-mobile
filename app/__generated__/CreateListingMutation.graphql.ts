/* tslint:disable */
/* eslint-disable */
/* @relayHash 5e29047ce9503785a297596dedc3ed6f */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type IsoCountryCode = "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AN" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CU" | "CV" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IR" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RU" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "ST" | "SV" | "SY" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW" | "%future added value";
export type CreateListingVariantInput = {
    option1: string;
    option2?: string | null;
    option3?: string | null;
    price?: number | null;
    compareAtPrice?: number | null;
    inventory?: number | null;
    grams?: number | null;
};
export type CreateListingOptionInput = {
    slug: string;
    position: number;
    values: Array<string>;
};
export type CreateListingShippingPolicyInput = {
    originCountryCode: IsoCountryCode;
    minProcessingDays: number;
    maxProcessingDays: number;
};
export type CreateListingShippingRateInput = {
    originCountryCode?: IsoCountryCode | null;
    destinationCountryCode?: IsoCountryCode | null;
    shippingZoneId?: string | null;
    primaryCost: number;
    secondaryCost?: number | null;
    tracking: boolean;
    minimumDays: number;
    maximumDays: number;
};
export type CreateListingMediaInput = {
    blobId: string;
    position: number;
};
export type CreateListingMutationVariables = {
    title: string;
    description: string;
    price: number;
    compareAtPrice?: number | null;
    inventory: number;
    grams?: number | null;
    minimumOffer?: number | null;
    acceptsOffers?: boolean | null;
    tags?: Array<string> | null;
    categoryId: string;
    variants?: Array<CreateListingVariantInput> | null;
    options?: Array<CreateListingOptionInput> | null;
    shippingPolicy: CreateListingShippingPolicyInput;
    shippingRates: Array<CreateListingShippingRateInput>;
    media: Array<CreateListingMediaInput>;
    acceptsPickup?: boolean | null;
    pickupFee?: number | null;
};
export type CreateListingMutationResponse = {
    readonly createListing: {
        readonly listing: {
            readonly id: string;
            readonly " $fragmentRefs": FragmentRefs<"DetailListing_listing">;
        } | null;
        readonly errors: {
            readonly fullMessages: ReadonlyArray<string>;
        } | null;
    } | null;
};
export type CreateListingMutation = {
    readonly response: CreateListingMutationResponse;
    readonly variables: CreateListingMutationVariables;
};



/*
mutation CreateListingMutation(
  $title: String!
  $description: String!
  $price: Int!
  $compareAtPrice: Int
  $inventory: Int!
  $grams: Int
  $minimumOffer: Int
  $acceptsOffers: Boolean
  $tags: [String!]
  $categoryId: ID!
  $variants: [CreateListingVariantInput!]
  $options: [CreateListingOptionInput!]
  $shippingPolicy: CreateListingShippingPolicyInput!
  $shippingRates: [CreateListingShippingRateInput!]!
  $media: [CreateListingMediaInput!]!
  $acceptsPickup: Boolean
  $pickupFee: Int
) {
  createListing(input: {title: $title, description: $description, price: $price, compareAtPrice: $compareAtPrice, inventory: $inventory, grams: $grams, minimumOffer: $minimumOffer, tags: $tags, categoryId: $categoryId, variants: $variants, options: $options, shippingPolicy: $shippingPolicy, shippingRates: $shippingRates, media: $media, acceptsOffers: $acceptsOffers, acceptsPickup: $acceptsPickup, pickupFee: $pickupFee}) {
    listing {
      id
      ...DetailListing_listing
    }
    errors {
      fullMessages
    }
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
    "name": "title",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "description",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "price",
    "type": "Int!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "compareAtPrice",
    "type": "Int",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "inventory",
    "type": "Int!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "grams",
    "type": "Int",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "minimumOffer",
    "type": "Int",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "acceptsOffers",
    "type": "Boolean",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "tags",
    "type": "[String!]",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "categoryId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "variants",
    "type": "[CreateListingVariantInput!]",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "options",
    "type": "[CreateListingOptionInput!]",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "shippingPolicy",
    "type": "CreateListingShippingPolicyInput!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "shippingRates",
    "type": "[CreateListingShippingRateInput!]!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "media",
    "type": "[CreateListingMediaInput!]!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "acceptsPickup",
    "type": "Boolean",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "pickupFee",
    "type": "Int",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "ObjectValue",
    "name": "input",
    "fields": [
      {
        "kind": "Variable",
        "name": "acceptsOffers",
        "variableName": "acceptsOffers"
      },
      {
        "kind": "Variable",
        "name": "acceptsPickup",
        "variableName": "acceptsPickup"
      },
      {
        "kind": "Variable",
        "name": "categoryId",
        "variableName": "categoryId"
      },
      {
        "kind": "Variable",
        "name": "compareAtPrice",
        "variableName": "compareAtPrice"
      },
      {
        "kind": "Variable",
        "name": "description",
        "variableName": "description"
      },
      {
        "kind": "Variable",
        "name": "grams",
        "variableName": "grams"
      },
      {
        "kind": "Variable",
        "name": "inventory",
        "variableName": "inventory"
      },
      {
        "kind": "Variable",
        "name": "media",
        "variableName": "media"
      },
      {
        "kind": "Variable",
        "name": "minimumOffer",
        "variableName": "minimumOffer"
      },
      {
        "kind": "Variable",
        "name": "options",
        "variableName": "options"
      },
      {
        "kind": "Variable",
        "name": "pickupFee",
        "variableName": "pickupFee"
      },
      {
        "kind": "Variable",
        "name": "price",
        "variableName": "price"
      },
      {
        "kind": "Variable",
        "name": "shippingPolicy",
        "variableName": "shippingPolicy"
      },
      {
        "kind": "Variable",
        "name": "shippingRates",
        "variableName": "shippingRates"
      },
      {
        "kind": "Variable",
        "name": "tags",
        "variableName": "tags"
      },
      {
        "kind": "Variable",
        "name": "title",
        "variableName": "title"
      },
      {
        "kind": "Variable",
        "name": "variants",
        "variableName": "variants"
      }
    ]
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
  "kind": "LinkedField",
  "alias": null,
  "name": "errors",
  "storageKey": null,
  "args": null,
  "concreteType": "ValidationErrors",
  "plural": false,
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "fullMessages",
      "args": null,
      "storageKey": null
    }
  ]
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "title",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "liked",
  "args": null,
  "storageKey": null
},
v6 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
},
v7 = [
  (v6/*: any*/),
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
v8 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v9 = [
  (v2/*: any*/),
  (v8/*: any*/)
],
v10 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "price",
  "args": null,
  "storageKey": null
},
v11 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "currency",
  "args": null,
  "storageKey": null
},
v12 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "compareAtPrice",
  "args": null,
  "storageKey": null
},
v13 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "priceVaries",
  "args": null,
  "storageKey": null
},
v14 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 25
  }
],
v15 = [
  (v6/*: any*/)
],
v16 = [
  {
    "kind": "Literal",
    "name": "variant",
    "value": "small"
  }
],
v17 = [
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
        "selections": (v15/*: any*/)
      },
      {
        "kind": "LinkedField",
        "alias": "thumbnails",
        "name": "media",
        "storageKey": "media(variant:\"small\")",
        "args": (v16/*: any*/),
        "concreteType": "Attachment",
        "plural": true,
        "selections": (v15/*: any*/)
      },
      (v4/*: any*/),
      (v10/*: any*/),
      (v12/*: any*/),
      (v13/*: any*/),
      (v11/*: any*/),
      {
        "kind": "ScalarField",
        "alias": null,
        "name": "updatedAt",
        "args": null,
        "storageKey": null
      },
      (v5/*: any*/)
    ]
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CreateListingMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createListing",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateListingPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "listing",
            "storageKey": null,
            "args": null,
            "concreteType": "Listing",
            "plural": false,
            "selections": [
              (v2/*: any*/),
              {
                "kind": "FragmentSpread",
                "name": "DetailListing_listing",
                "args": null
              }
            ]
          },
          (v3/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateListingMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createListing",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateListingPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "listing",
            "storageKey": null,
            "args": null,
            "concreteType": "Listing",
            "plural": false,
            "selections": [
              (v2/*: any*/),
              (v4/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "bookmarked",
                "args": null,
                "storageKey": null
              },
              (v5/*: any*/),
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
                "selections": (v7/*: any*/)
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
                  (v8/*: any*/),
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
                "selections": (v9/*: any*/)
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "categories",
                "storageKey": null,
                "args": null,
                "concreteType": "Category",
                "plural": true,
                "selections": (v9/*: any*/)
              },
              (v10/*: any*/),
              (v11/*: any*/),
              (v12/*: any*/),
              (v13/*: any*/),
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
                    "args": (v14/*: any*/),
                    "concreteType": "ListingConnection",
                    "plural": false,
                    "selections": (v17/*: any*/)
                  },
                  (v2/*: any*/)
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "similarListings",
                "storageKey": "similarListings(first:25)",
                "args": (v14/*: any*/),
                "concreteType": "ListingConnection",
                "plural": false,
                "selections": (v17/*: any*/)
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
                "args": (v16/*: any*/),
                "concreteType": "Attachment",
                "plural": true,
                "selections": (v7/*: any*/)
              }
            ]
          },
          (v3/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "CreateListingMutation",
    "id": null,
    "text": "mutation CreateListingMutation(\n  $title: String!\n  $description: String!\n  $price: Int!\n  $compareAtPrice: Int\n  $inventory: Int!\n  $grams: Int\n  $minimumOffer: Int\n  $acceptsOffers: Boolean\n  $tags: [String!]\n  $categoryId: ID!\n  $variants: [CreateListingVariantInput!]\n  $options: [CreateListingOptionInput!]\n  $shippingPolicy: CreateListingShippingPolicyInput!\n  $shippingRates: [CreateListingShippingRateInput!]!\n  $media: [CreateListingMediaInput!]!\n  $acceptsPickup: Boolean\n  $pickupFee: Int\n) {\n  createListing(input: {title: $title, description: $description, price: $price, compareAtPrice: $compareAtPrice, inventory: $inventory, grams: $grams, minimumOffer: $minimumOffer, tags: $tags, categoryId: $categoryId, variants: $variants, options: $options, shippingPolicy: $shippingPolicy, shippingRates: $shippingRates, media: $media, acceptsOffers: $acceptsOffers, acceptsPickup: $acceptsPickup, pickupFee: $pickupFee}) {\n    listing {\n      id\n      ...DetailListing_listing\n    }\n    errors {\n      fullMessages\n    }\n  }\n}\n\nfragment Avatar_user on User {\n  avatar\n}\n\nfragment DetailListingActions_listing on Listing {\n  id\n  bookmarked\n  liked\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  user {\n    id\n  }\n}\n\nfragment DetailListingDescription_listing on Listing {\n  id\n  title\n  brand {\n    id\n    name\n  }\n  categories {\n    id\n    name\n  }\n  price\n  currency\n  compareAtPrice\n  priceVaries\n  description\n  createdAt\n  tags\n}\n\nfragment DetailListingFooter_listing on Listing {\n  user {\n    id\n  }\n  soldOut\n}\n\nfragment DetailListingRelatedItems_listing on Listing {\n  id\n  user {\n    name\n    username\n    id\n  }\n  shop {\n    listings(first: 25) {\n      nodes {\n        ...ListingCard_listing\n        id\n      }\n    }\n    id\n  }\n  similarListings(first: 25) {\n    nodes {\n      ...ListingCard_listing\n      id\n    }\n  }\n}\n\nfragment DetailListingShop_listing on Listing {\n  id\n  user {\n    id\n    name\n    username\n    listingsCount\n    follows\n    ...Avatar_user\n  }\n}\n\nfragment DetailListing_listing on Listing {\n  id\n  title\n  ...DetailListingActions_listing\n  ...DetailListingDescription_listing\n  ...DetailListingRelatedItems_listing\n  ...DetailListingShop_listing\n  ...DetailListingFooter_listing\n  ...ListingItemMedia_listing\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price\n  compareAtPrice\n  priceVaries\n  currency\n  updatedAt\n  liked\n}\n\nfragment ListingItemMedia_listing on Listing {\n  id\n  thumbs: media(variant: small) {\n    url\n    type\n    position\n  }\n  media(variant: large) {\n    url\n    type\n    position\n  }\n  liked\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '60328c9637c927b1453aafb6bdbe73b1';
export default node;
