/* tslint:disable */
/* eslint-disable */
/* @relayHash c8a3b407fc540672260fa41a533a073d */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type SignUpMutationVariables = {
    email: string;
    password: string;
    username: string;
    birthday: unknown;
};
export type SignUpMutationResponse = {
    readonly signUp: {
        readonly user: {
            readonly " $fragmentRefs": FragmentRefs<"User_user">;
        } | null;
        readonly authToken: {
            readonly refreshToken: string;
            readonly accessToken: string;
        } | null;
        readonly errors: {
            readonly fullMessages: ReadonlyArray<string>;
        } | null;
    } | null;
};
export type SignUpMutation = {
    readonly response: SignUpMutationResponse;
    readonly variables: SignUpMutationVariables;
};



/*
mutation SignUpMutation(
  $email: String!
  $password: String!
  $username: String!
  $birthday: ISO8601DateTime!
) {
  signUp(input: {email: $email, password: $password, username: $username, birthday: $birthday}) {
    user {
      ...User_user
      id
    }
    authToken {
      refreshToken
      accessToken
    }
    errors {
      fullMessages
    }
  }
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
  }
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

fragment UserFeedback_user on User {
  id
}

fragment UserHeader_user on User {
  id
  bio
  name
  username
  follows
  follower
  mutualFollowers {
    nodes {
      id
      username
    }
    totalCount
  }
  shop {
    id
    vacationUntil: vacationUntill
    vacationEnabled
    vacationMessage
  }
  counter {
    followers
    following
    listings
  }
  ...Avatar_user
}

fragment UserInfo_user on User {
  id
}

fragment UserListings_user on User {
  username
  shop {
    listings {
      nodes {
        ...ListingCard_listing
        id
      }
    }
    id
  }
}

fragment User_user on User {
  id
  username
  ...UserHeader_user
  ...UserListings_user
  ...UserInfo_user
  ...UserFeedback_user
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "email",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "password",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "username",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "birthday",
    "type": "ISO8601DateTime!",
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
        "name": "birthday",
        "variableName": "birthday"
      },
      {
        "kind": "Variable",
        "name": "email",
        "variableName": "email"
      },
      {
        "kind": "Variable",
        "name": "password",
        "variableName": "password"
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
  "name": "authToken",
  "storageKey": null,
  "args": null,
  "concreteType": "AuthToken",
  "plural": false,
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "refreshToken",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "accessToken",
      "args": null,
      "storageKey": null
    }
  ]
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
  "name": "id",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "username",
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
  (v6/*: any*/)
],
v8 = [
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
    "name": "SignUpMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "signUp",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "SignUpPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "user",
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
          (v2/*: any*/),
          (v3/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "SignUpMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "signUp",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "SignUpPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "user",
            "storageKey": null,
            "args": null,
            "concreteType": "User",
            "plural": false,
            "selections": [
              (v4/*: any*/),
              (v5/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "bio",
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
                "name": "follows",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "follower",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "mutualFollowers",
                "storageKey": null,
                "args": null,
                "concreteType": "UserConnection",
                "plural": false,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "nodes",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "User",
                    "plural": true,
                    "selections": [
                      (v4/*: any*/),
                      (v5/*: any*/)
                    ]
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "totalCount",
                    "args": null,
                    "storageKey": null
                  }
                ]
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
                  (v4/*: any*/),
                  {
                    "kind": "ScalarField",
                    "alias": "vacationUntil",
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
                          (v4/*: any*/),
                          {
                            "kind": "LinkedField",
                            "alias": null,
                            "name": "media",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "Attachment",
                            "plural": true,
                            "selections": (v7/*: any*/)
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
                            "selections": (v7/*: any*/)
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
                            "selections": (v8/*: any*/)
                          },
                          {
                            "kind": "LinkedField",
                            "alias": null,
                            "name": "compareAtPrice",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "Money",
                            "plural": false,
                            "selections": (v8/*: any*/)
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
                              (v4/*: any*/)
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "counter",
                "storageKey": null,
                "args": null,
                "concreteType": "UserCounter",
                "plural": false,
                "selections": [
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "followers",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "following",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "listings",
                    "args": null,
                    "storageKey": null
                  }
                ]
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
                  (v6/*: any*/),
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
          (v2/*: any*/),
          (v3/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "SignUpMutation",
    "id": null,
    "text": "mutation SignUpMutation(\n  $email: String!\n  $password: String!\n  $username: String!\n  $birthday: ISO8601DateTime!\n) {\n  signUp(input: {email: $email, password: $password, username: $username, birthday: $birthday}) {\n    user {\n      ...User_user\n      id\n    }\n    authToken {\n      refreshToken\n      accessToken\n    }\n    errors {\n      fullMessages\n    }\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment ListingCard_listing on Listing {\n  id\n  media {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  title\n  price {\n    cents\n    formatted\n    free\n  }\n  compareAtPrice {\n    cents\n    formatted\n    free\n  }\n  priceVaries\n  currency\n  updatedAt\n  liked\n  user {\n    id\n  }\n}\n\nfragment UserFeedback_user on User {\n  id\n}\n\nfragment UserHeader_user on User {\n  id\n  bio\n  name\n  username\n  follows\n  follower\n  mutualFollowers {\n    nodes {\n      id\n      username\n    }\n    totalCount\n  }\n  shop {\n    id\n    vacationUntil: vacationUntill\n    vacationEnabled\n    vacationMessage\n  }\n  counter {\n    followers\n    following\n    listings\n  }\n  ...Avatar_user\n}\n\nfragment UserInfo_user on User {\n  id\n}\n\nfragment UserListings_user on User {\n  username\n  shop {\n    listings {\n      nodes {\n        ...ListingCard_listing\n        id\n      }\n    }\n    id\n  }\n}\n\nfragment User_user on User {\n  id\n  username\n  ...UserHeader_user\n  ...UserListings_user\n  ...UserInfo_user\n  ...UserFeedback_user\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '7df2509af3591459047fadc8257d4b67';
export default node;
