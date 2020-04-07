/* tslint:disable */
/* eslint-disable */
/* @relayHash 82057d58fa34e62301bd1f898da797d6 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ExploreScreenQueryVariables = {};
export type ExploreScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"RecommendedUsers_viewer">;
    } | null;
};
export type ExploreScreenQuery = {
    readonly response: ExploreScreenQueryResponse;
    readonly variables: ExploreScreenQueryVariables;
};



/*
query ExploreScreenQuery {
  viewer {
    ...RecommendedUsers_viewer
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

fragment RecommendedUsers_viewer on User {
  id
  recommendedUsers {
    nodes {
      id
      ...UserCard_user
    }
  }
}

fragment UserCard_user on User {
  id
  name
  username
  listings(first: 6) {
    nodes {
      id
      ...ListingGridItem_listing
    }
  }
  ...Avatar_user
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
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ExploreScreenQuery",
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
            "name": "RecommendedUsers_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ExploreScreenQuery",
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
          (v0/*: any*/),
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "recommendedUsers",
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
                  (v0/*: any*/),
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
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "listings",
                    "storageKey": "listings(first:6)",
                    "args": [
                      {
                        "kind": "Literal",
                        "name": "first",
                        "value": 6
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
                          (v0/*: any*/),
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
                          }
                        ]
                      }
                    ]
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
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "ExploreScreenQuery",
    "id": null,
    "text": "query ExploreScreenQuery {\n  viewer {\n    ...RecommendedUsers_viewer\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar\n}\n\nfragment ListingGridItem_listing on Listing {\n  id\n  media(variant: large) {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n}\n\nfragment RecommendedUsers_viewer on User {\n  id\n  recommendedUsers {\n    nodes {\n      id\n      ...UserCard_user\n    }\n  }\n}\n\nfragment UserCard_user on User {\n  id\n  name\n  username\n  listings(first: 6) {\n    nodes {\n      id\n      ...ListingGridItem_listing\n    }\n  }\n  ...Avatar_user\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '50d145b4c7c96e979b4a23dedd7121ff';
export default node;
