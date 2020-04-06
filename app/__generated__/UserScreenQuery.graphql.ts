/* tslint:disable */
/* eslint-disable */
/* @relayHash 96b147d50984d7440b451cdbfce63c7c */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserScreenQueryVariables = {
    userId: string;
};
export type UserScreenQueryResponse = {
    readonly user: {
        readonly " $fragmentRefs": FragmentRefs<"User_user">;
    } | null;
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"User_viewer">;
    } | null;
};
export type UserScreenQuery = {
    readonly response: UserScreenQueryResponse;
    readonly variables: UserScreenQueryVariables;
};



/*
query UserScreenQuery(
  $userId: ID!
) {
  user: node(id: $userId) {
    __typename
    ... on User {
      ...User_user
    }
    id
  }
  viewer {
    ...User_viewer
    id
  }
}

fragment Avatar_user on User {
  avatar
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
      name
    }
  }
  shop {
    id
    vacationUntil: vacationUntill
    vacationEnabled
    vacationMessage
  }
  followingCount
  followersCount
  listingsCount
  ...Avatar_user
}

fragment User_user on User {
  id
  username
  shop {
    listings {
      nodes {
        ...ListingGridItem_listing
        id
      }
    }
    id
  }
  ...UserHeader_user
  ...Avatar_user
}

fragment User_viewer on User {
  id
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "userId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "userId"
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
    "name": "url",
    "args": null,
    "storageKey": null
  }
],
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "UserScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "user",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "InlineFragment",
            "type": "User",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "User_user",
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
            "name": "User_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "UserScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "user",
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
            "type": "User",
            "selections": [
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "username",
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
                          (v2/*: any*/),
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
                            "selections": (v3/*: any*/)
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
                            "selections": (v3/*: any*/)
                          }
                        ]
                      }
                    ]
                  },
                  (v2/*: any*/),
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
                  }
                ]
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "bio",
                "args": null,
                "storageKey": null
              },
              (v4/*: any*/),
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
                      (v2/*: any*/),
                      (v4/*: any*/)
                    ]
                  }
                ]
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
                "name": "avatar",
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
    "name": "UserScreenQuery",
    "id": null,
    "text": "query UserScreenQuery(\n  $userId: ID!\n) {\n  user: node(id: $userId) {\n    __typename\n    ... on User {\n      ...User_user\n    }\n    id\n  }\n  viewer {\n    ...User_viewer\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar\n}\n\nfragment ListingGridItem_listing on Listing {\n  id\n  media(variant: large) {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n}\n\nfragment UserHeader_user on User {\n  id\n  bio\n  name\n  username\n  follows\n  follower\n  mutualFollowers {\n    nodes {\n      id\n      name\n    }\n  }\n  shop {\n    id\n    vacationUntil: vacationUntill\n    vacationEnabled\n    vacationMessage\n  }\n  followingCount\n  followersCount\n  listingsCount\n  ...Avatar_user\n}\n\nfragment User_user on User {\n  id\n  username\n  shop {\n    listings {\n      nodes {\n        ...ListingGridItem_listing\n        id\n      }\n    }\n    id\n  }\n  ...UserHeader_user\n  ...Avatar_user\n}\n\nfragment User_viewer on User {\n  id\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '7a13257e8889a417edfa27dc4f474cad';
export default node;
