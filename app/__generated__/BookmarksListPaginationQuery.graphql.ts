/* tslint:disable */
/* eslint-disable */
/* @relayHash 2cf6ddca8fea41ccd0f5b212e5264996 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type BookmarksListPaginationQueryVariables = {
    count: number;
    cursor?: string | null;
};
export type BookmarksListPaginationQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"BookmarksList_viewer">;
    } | null;
};
export type BookmarksListPaginationQuery = {
    readonly response: BookmarksListPaginationQueryResponse;
    readonly variables: BookmarksListPaginationQueryVariables;
};



/*
query BookmarksListPaginationQuery(
  $count: Int!
  $cursor: String
) {
  viewer {
    ...BookmarksList_viewer_1G22uz
    id
  }
}

fragment BookmarksList_viewer_1G22uz on User {
  bookmarks(first: $count, after: $cursor) {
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
    "kind": "LocalArgument",
    "name": "count",
    "type": "Int!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "cursor",
    "type": "String",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "after",
    "variableName": "cursor"
  },
  {
    "kind": "Variable",
    "name": "first",
    "variableName": "count"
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
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "BookmarksListPaginationQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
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
            "name": "BookmarksList_viewer",
            "args": [
              {
                "kind": "Variable",
                "name": "count",
                "variableName": "count"
              },
              {
                "kind": "Variable",
                "name": "cursor",
                "variableName": "cursor"
              }
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "BookmarksListPaginationQuery",
    "argumentDefinitions": (v0/*: any*/),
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
            "alias": null,
            "name": "bookmarks",
            "storageKey": null,
            "args": (v1/*: any*/),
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
            "alias": null,
            "name": "bookmarks",
            "args": (v1/*: any*/),
            "handle": "connection",
            "key": "BookmarksList_bookmarks",
            "filters": null
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "BookmarksListPaginationQuery",
    "id": null,
    "text": "query BookmarksListPaginationQuery(\n  $count: Int!\n  $cursor: String\n) {\n  viewer {\n    ...BookmarksList_viewer_1G22uz\n    id\n  }\n}\n\nfragment BookmarksList_viewer_1G22uz on User {\n  bookmarks(first: $count, after: $cursor) {\n    edges {\n      node {\n        ...ListingGridItem_listing\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment ListingGridItem_listing on Listing {\n  id\n  media(variant: large) {\n    url\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'ddb010c5a644456c0eb246c7d769840b';
export default node;
