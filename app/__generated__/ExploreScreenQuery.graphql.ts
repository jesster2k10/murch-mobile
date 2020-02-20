/* tslint:disable */
/* eslint-disable */
/* @relayHash 74b2eb11206a4702a414fef523c3b96e */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ExploreScreenQueryVariables = {};
export type ExploreScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"ExploreGrid_viewer">;
    } | null;
};
export type ExploreScreenQuery = {
    readonly response: ExploreScreenQueryResponse;
    readonly variables: ExploreScreenQueryVariables;
};



/*
query ExploreScreenQuery {
  viewer {
    ...ExploreGrid_viewer
    id
  }
}

fragment ExploreGrid_viewer on User {
  feed: exploreFeed(first: 20) {
    edges {
      node {
        ...ListingGridItem_listing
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

fragment ListingGridItem_listing on Listing {
  id
  media(variant: large) {
    url
  }
  thumbnails: media(variant: small) {
    url
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "Literal",
    "name": "first",
    "value": 20
  }
],
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v2 = [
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
            "name": "ExploreGrid_viewer",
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
          {
            "kind": "LinkedField",
            "alias": "feed",
            "name": "exploreFeed",
            "storageKey": "exploreFeed(first:20)",
            "args": (v0/*: any*/),
            "concreteType": "ListingConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "edges",
                "storageKey": null,
                "args": null,
                "concreteType": "ListingEdge",
                "plural": true,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "node",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Listing",
                    "plural": false,
                    "selections": [
                      (v1/*: any*/),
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
                        "selections": (v2/*: any*/)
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
                        "selections": (v2/*: any*/)
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "__typename",
                        "args": null,
                        "storageKey": null
                      }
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
            "alias": "feed",
            "name": "exploreFeed",
            "args": (v0/*: any*/),
            "handle": "connection",
            "key": "ExploreGrid_feed",
            "filters": null
          },
          (v1/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "ExploreScreenQuery",
    "id": null,
    "text": "query ExploreScreenQuery {\n  viewer {\n    ...ExploreGrid_viewer\n    id\n  }\n}\n\nfragment ExploreGrid_viewer on User {\n  feed: exploreFeed(first: 20) {\n    edges {\n      node {\n        ...ListingGridItem_listing\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment ListingGridItem_listing on Listing {\n  id\n  media(variant: large) {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'fe14b1a87d6e0b29f2f05fa19c21a382';
export default node;
