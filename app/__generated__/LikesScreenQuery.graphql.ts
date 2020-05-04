/* tslint:disable */
/* eslint-disable */
/* @relayHash a7c3a03088293a8e82170663672df073 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type LikesScreenQueryVariables = {
    listingId: string;
};
export type LikesScreenQueryResponse = {
    readonly node: {
        readonly " $fragmentRefs": FragmentRefs<"LikesList_listing">;
    } | null;
    readonly viewer: {
        readonly id: string;
    } | null;
};
export type LikesScreenQuery = {
    readonly response: LikesScreenQueryResponse;
    readonly variables: LikesScreenQueryVariables;
};



/*
query LikesScreenQuery(
  $listingId: ID!
) {
  node(id: $listingId) {
    __typename
    ... on Listing {
      ...LikesList_listing
    }
    id
  }
  viewer {
    id
  }
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
  }
}

fragment LikesList_listing on Listing {
  id
  likes(first: 10) {
    edges {
      node {
        ...UserListItem_user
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

fragment UserListItem_user on User {
  id
  username
  name
  follows
  ...Avatar_user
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
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "__typename",
  "args": null,
  "storageKey": null
},
v5 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 10
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "LikesScreenQuery",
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
                "name": "LikesList_listing",
                "args": null
              }
            ]
          }
        ]
      },
      (v3/*: any*/)
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "LikesScreenQuery",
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
          (v4/*: any*/),
          (v2/*: any*/),
          {
            "kind": "InlineFragment",
            "type": "Listing",
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "likes",
                "storageKey": "likes(first:10)",
                "args": (v5/*: any*/),
                "concreteType": "UserConnection",
                "plural": false,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "edges",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "UserEdge",
                    "plural": true,
                    "selections": [
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "node",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "User",
                        "plural": false,
                        "selections": [
                          (v2/*: any*/),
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
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "url",
                                "args": null,
                                "storageKey": null
                              },
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "dominantColor",
                                "args": null,
                                "storageKey": null
                              }
                            ]
                          },
                          (v4/*: any*/)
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
                "name": "likes",
                "args": (v5/*: any*/),
                "handle": "connection",
                "key": "LikesList_likes",
                "filters": null
              }
            ]
          }
        ]
      },
      (v3/*: any*/)
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "LikesScreenQuery",
    "id": null,
    "text": "query LikesScreenQuery(\n  $listingId: ID!\n) {\n  node(id: $listingId) {\n    __typename\n    ... on Listing {\n      ...LikesList_listing\n    }\n    id\n  }\n  viewer {\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment LikesList_listing on Listing {\n  id\n  likes(first: 10) {\n    edges {\n      node {\n        ...UserListItem_user\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment UserListItem_user on User {\n  id\n  username\n  name\n  follows\n  ...Avatar_user\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '4a1dfe1e0425829ece5a6152b9ee2d20';
export default node;
