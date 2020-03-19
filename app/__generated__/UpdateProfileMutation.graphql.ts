/* tslint:disable */
/* eslint-disable */
/* @relayHash 6d2a5802cec5beb42fb6a74803edd518 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type IsoCountryCode = "%future added value" | "AD" | "AE" | "AF" | "AG" | "AI" | "AL" | "AM" | "AN" | "AO" | "AQ" | "AR" | "AS" | "AT" | "AU" | "AW" | "AX" | "AZ" | "BA" | "BB" | "BD" | "BE" | "BF" | "BG" | "BH" | "BI" | "BJ" | "BL" | "BM" | "BN" | "BO" | "BR" | "BS" | "BT" | "BV" | "BW" | "BY" | "BZ" | "CA" | "CC" | "CD" | "CF" | "CG" | "CH" | "CI" | "CK" | "CL" | "CM" | "CN" | "CO" | "CR" | "CU" | "CV" | "CX" | "CY" | "CZ" | "DE" | "DJ" | "DK" | "DM" | "DO" | "DZ" | "EC" | "EE" | "EG" | "EH" | "ER" | "ES" | "ET" | "FI" | "FJ" | "FK" | "FM" | "FO" | "FR" | "GA" | "GB" | "GD" | "GE" | "GF" | "GG" | "GH" | "GI" | "GL" | "GM" | "GN" | "GP" | "GQ" | "GR" | "GS" | "GT" | "GU" | "GW" | "GY" | "HK" | "HM" | "HN" | "HR" | "HT" | "HU" | "ID" | "IE" | "IL" | "IM" | "IN" | "IO" | "IQ" | "IR" | "IS" | "IT" | "JE" | "JM" | "JO" | "JP" | "KE" | "KG" | "KH" | "KI" | "KM" | "KN" | "KR" | "KW" | "KY" | "KZ" | "LA" | "LB" | "LC" | "LI" | "LK" | "LR" | "LS" | "LT" | "LU" | "LV" | "LY" | "MA" | "MC" | "MD" | "ME" | "MF" | "MG" | "MH" | "MK" | "ML" | "MM" | "MN" | "MO" | "MP" | "MQ" | "MR" | "MS" | "MT" | "MU" | "MV" | "MW" | "MX" | "MY" | "MZ" | "NA" | "NC" | "NE" | "NF" | "NG" | "NI" | "NL" | "NO" | "NP" | "NR" | "NU" | "NZ" | "OM" | "PA" | "PE" | "PF" | "PG" | "PH" | "PK" | "PL" | "PM" | "PN" | "PR" | "PS" | "PT" | "PW" | "PY" | "QA" | "RE" | "RO" | "RS" | "RU" | "RW" | "SA" | "SB" | "SC" | "SD" | "SE" | "SG" | "SH" | "SI" | "SJ" | "SK" | "SL" | "SM" | "SN" | "SO" | "SR" | "ST" | "SV" | "SY" | "SZ" | "TC" | "TD" | "TF" | "TG" | "TH" | "TJ" | "TK" | "TL" | "TM" | "TN" | "TO" | "TR" | "TT" | "TV" | "TW" | "TZ" | "UA" | "UG" | "UM" | "US" | "UY" | "UZ" | "VA" | "VC" | "VE" | "VG" | "VI" | "VN" | "VU" | "WF" | "WS" | "YE" | "YT" | "ZA" | "ZM" | "ZW" | "%future added value";
export type IsoLanguage = "AA" | "AB" | "AE" | "AF" | "AK" | "AM" | "AN" | "AR" | "AS" | "AV" | "AY" | "AZ" | "BA" | "BE" | "BG" | "BH" | "BI" | "BM" | "BN" | "BO" | "BR" | "BS" | "CA" | "CE" | "CH" | "CO" | "CR" | "CS" | "CU" | "CV" | "CY" | "DA" | "DE" | "DV" | "EE" | "EL" | "EN" | "EO" | "ES" | "ET" | "EU" | "FA" | "FF" | "FI" | "FJ" | "FO" | "FR" | "FY" | "GA" | "GD" | "GL" | "GN" | "GU" | "GV" | "HA" | "HE" | "HI" | "HO" | "HR" | "HT" | "HU" | "HY" | "HZ" | "IA" | "ID" | "IE" | "IG" | "II" | "IK" | "IO" | "IS" | "IT" | "IU" | "JA" | "JV" | "KA" | "KG" | "KI" | "KJ" | "KK" | "KL" | "KM" | "KN" | "KO" | "KR" | "KS" | "KU" | "KV" | "KW" | "KY" | "LA" | "LB" | "LG" | "LI" | "LN" | "LO" | "LT" | "LU" | "LV" | "MG" | "MH" | "MI" | "MK" | "ML" | "MN" | "MR" | "MS" | "MT" | "MY" | "NA" | "NB" | "ND" | "NE" | "NG" | "NL" | "NN" | "NO" | "NR" | "NV" | "NY" | "OC" | "OJ" | "OM" | "OR" | "OS" | "PA" | "PI" | "PL" | "PS" | "PT" | "QU" | "RM" | "RN" | "RO" | "RU" | "RW" | "SA" | "SC" | "SD" | "SE" | "SG" | "SI" | "SK" | "SL" | "SM" | "SN" | "SO" | "SQ" | "SR" | "SS" | "ST" | "SU" | "SV" | "SW" | "TA" | "TE" | "TG" | "TH" | "TI" | "TK" | "TL" | "TN" | "TO" | "TR" | "TS" | "TT" | "TW" | "TY" | "UG" | "UK" | "UR" | "UZ" | "VE" | "VI" | "VO" | "WA" | "WO" | "XH" | "YI" | "YO" | "ZA" | "ZH" | "%future added value";
export type ShopAttributes = {
    currency?: Currency | null;
    vacationEnabled?: boolean | null;
    vacationMessage?: string | null;
    vacationUntill?: unknown | null;
    announcement?: string | null;
    policyWelcome?: string | null;
    policyShipping?: string | null;
    policyRefunds?: string | null;
    policyAdditional?: string | null;
    countryCode?: IsoCountryCode | null;
    isoLanguage?: IsoLanguage | null;
    enabledComments?: boolean | null;
    enabledNotifications?: boolean | null;
    enabledOffers?: boolean | null;
};
export type UpdateProfileMutationVariables = {
    name?: string | null;
    username?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    dateOfBirth?: unknown | null;
    avatarBlobId?: string | null;
    shopAttributes?: ShopAttributes | null;
    bio?: string | null;
};
export type UpdateProfileMutationResponse = {
    readonly updateProfile: {
        readonly viewer: {
            readonly " $fragmentRefs": FragmentRefs<"User_user">;
        } | null;
        readonly errors: {
            readonly fullMessages: ReadonlyArray<string>;
        } | null;
    } | null;
};
export type UpdateProfileMutation = {
    readonly response: UpdateProfileMutationResponse;
    readonly variables: UpdateProfileMutationVariables;
};



/*
mutation UpdateProfileMutation(
  $name: String
  $username: String
  $firstName: String
  $lastName: String
  $dateOfBirth: Date
  $avatarBlobId: String
  $shopAttributes: ShopAttributes
  $bio: String
) {
  updateProfile(input: {name: $name, username: $username, firstName: $firstName, lastName: $lastName, dateOfBirth: $dateOfBirth, avatarBlobId: $avatarBlobId, shopAttributes: $shopAttributes, bio: $bio}) {
    viewer {
      ...User_user
      id
    }
    errors {
      fullMessages
    }
  }
}

fragment ListingGridItem_listing on Listing {
  id
  media(variant: large) {
    url
  }
  thumbnails: media(variant: small) {
    url
  }
}

fragment User_user on User {
  id
  username
  name
  followingCount
  followersCount
  listingsCount
  isFollowing
  isFollower
  bio
  thumbAvatar: avatar(variant: thumb)
  avatar(variant: medium)
  shop {
    id
    vacationUntill
    vacationEnabled
    vacationMessage
    announcement
    policyRefunds
    policyWelcome
    policyShipping
    policyAdditional
    listings(first: 10) {
      nodes {
        ...ListingGridItem_listing
        id
      }
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "name",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "username",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "firstName",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "lastName",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "dateOfBirth",
    "type": "Date",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "avatarBlobId",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "shopAttributes",
    "type": "ShopAttributes",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "bio",
    "type": "String",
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
        "name": "avatarBlobId",
        "variableName": "avatarBlobId"
      },
      {
        "kind": "Variable",
        "name": "bio",
        "variableName": "bio"
      },
      {
        "kind": "Variable",
        "name": "dateOfBirth",
        "variableName": "dateOfBirth"
      },
      {
        "kind": "Variable",
        "name": "firstName",
        "variableName": "firstName"
      },
      {
        "kind": "Variable",
        "name": "lastName",
        "variableName": "lastName"
      },
      {
        "kind": "Variable",
        "name": "name",
        "variableName": "name"
      },
      {
        "kind": "Variable",
        "name": "shopAttributes",
        "variableName": "shopAttributes"
      },
      {
        "kind": "Variable",
        "name": "username",
        "variableName": "username"
      }
    ]
  }
],
v2 = {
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
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v4 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "UpdateProfileMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "updateProfile",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "UpdateProfilePayload",
        "plural": false,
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
                "name": "User_user",
                "args": null
              }
            ]
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "UpdateProfileMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "updateProfile",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "UpdateProfilePayload",
        "plural": false,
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
              (v3/*: any*/),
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
                "name": "name",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "followingCount",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "followersCount",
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
                "name": "isFollowing",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "isFollower",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "bio",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": "thumbAvatar",
                "name": "avatar",
                "args": [
                  {
                    "kind": "Literal",
                    "name": "variant",
                    "value": "thumb"
                  }
                ],
                "storageKey": "avatar(variant:\"thumb\")"
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "avatar",
                "args": [
                  {
                    "kind": "Literal",
                    "name": "variant",
                    "value": "medium"
                  }
                ],
                "storageKey": "avatar(variant:\"medium\")"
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
                  (v3/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "vacationUntill",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "vacationEnabled",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "vacationMessage",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "announcement",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "policyRefunds",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "policyWelcome",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "policyShipping",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "policyAdditional",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listings",
                    "storageKey": "listings(first:10)",
                    "args": [
                      {
                        "kind": "Literal",
                        "name": "first",
                        "value": 10
                      }
                    ],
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
                          (v3/*: any*/),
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
                            "selections": (v4/*: any*/)
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "UpdateProfileMutation",
    "id": null,
    "text": "mutation UpdateProfileMutation(\n  $name: String\n  $username: String\n  $firstName: String\n  $lastName: String\n  $dateOfBirth: Date\n  $avatarBlobId: String\n  $shopAttributes: ShopAttributes\n  $bio: String\n) {\n  updateProfile(input: {name: $name, username: $username, firstName: $firstName, lastName: $lastName, dateOfBirth: $dateOfBirth, avatarBlobId: $avatarBlobId, shopAttributes: $shopAttributes, bio: $bio}) {\n    viewer {\n      ...User_user\n      id\n    }\n    errors {\n      fullMessages\n    }\n  }\n}\n\nfragment ListingGridItem_listing on Listing {\n  id\n  media(variant: large) {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n}\n\nfragment User_user on User {\n  id\n  username\n  name\n  followingCount\n  followersCount\n  listingsCount\n  isFollowing\n  isFollower\n  bio\n  thumbAvatar: avatar(variant: thumb)\n  avatar(variant: medium)\n  shop {\n    id\n    vacationUntill\n    vacationEnabled\n    vacationMessage\n    announcement\n    policyRefunds\n    policyWelcome\n    policyShipping\n    policyAdditional\n    listings(first: 10) {\n      nodes {\n        ...ListingGridItem_listing\n        id\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '2936cce618a902d620a6c7faa538a321';
export default node;
