/* tslint:disable */
/* eslint-disable */
/* @relayHash a2b31f25070a35abdbb364e1f960b648 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ChatPaginationQueryVariables = {
    count: number;
    cursor?: string | null;
    chatId: string;
};
export type ChatPaginationQueryResponse = {
    readonly node: {
        readonly " $fragmentRefs": FragmentRefs<"Chat_chat">;
    } | null;
};
export type ChatPaginationQuery = {
    readonly response: ChatPaginationQueryResponse;
    readonly variables: ChatPaginationQueryVariables;
};



/*
query ChatPaginationQuery(
  $count: Int!
  $cursor: String
  $chatId: ID!
) {
  node(id: $chatId) {
    __typename
    ... on Chat {
      ...Chat_chat_1G22uz
    }
    id
  }
}

fragment Accessory_listing on Listing {
  id
  soldOut
  acceptsOffers
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
  }
}

fragment ChatHeader_chat on Chat {
  id
  receiver {
    id
    username
    name
    lastActive
    ...Avatar_user
  }
  listing {
    ...ListingRow_listing
    id
  }
}

fragment Chat_chat_1G22uz on Chat {
  id
  messages(first: $count, after: $cursor) {
    edges {
      node {
        _id: uuid
        text: content
        user: sender {
          _id: id
          username
          avatar {
            url
          }
          id
        }
        system: systemMessage
        media {
          url
          type
        }
        createdAt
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
  listing {
    ...Accessory_listing
    id
  }
  ...ChatHeader_chat
}

fragment ListingRow_listing on Listing {
  id
  title
  compareAtPrice {
    formatted
    cents
    free
  }
  price {
    formatted
    cents
    free
  }
  thumbnails: media(variant: small) {
    url
  }
  inventory
  soldOut
  currency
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
  },
  {
    "kind": "LocalArgument",
    "name": "chatId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "chatId"
  }
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "__typename",
  "args": null,
  "storageKey": null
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
    "name": "formatted",
    "args": null,
    "storageKey": null
  },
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
    "name": "free",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ChatPaginationQuery",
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
            "type": "Chat",
            "selections": [
              {
                "kind": "FragmentSpread",
                "name": "Chat_chat",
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
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ChatPaginationQuery",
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
          (v2/*: any*/),
          (v3/*: any*/),
          {
            "kind": "InlineFragment",
            "type": "Chat",
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "messages",
                "storageKey": null,
                "args": (v4/*: any*/),
                "concreteType": "ChatMessageConnection",
                "plural": false,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "edges",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "ChatMessageEdge",
                    "plural": true,
                    "selections": [
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "node",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "ChatMessage",
                        "plural": false,
                        "selections": [
                          {
                            "kind": "ScalarField",
                            "alias": "_id",
                            "name": "uuid",
                            "args": null,
                            "storageKey": null
                          },
                          {
                            "kind": "ScalarField",
                            "alias": "text",
                            "name": "content",
                            "args": null,
                            "storageKey": null
                          },
                          {
                            "kind": "LinkedField",
                            "alias": "user",
                            "name": "sender",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "User",
                            "plural": false,
                            "selections": [
                              {
                                "kind": "ScalarField",
                                "alias": "_id",
                                "name": "id",
                                "args": null,
                                "storageKey": null
                              },
                              (v5/*: any*/),
                              {
                                "kind": "LinkedField",
                                "alias": null,
                                "name": "avatar",
                                "storageKey": null,
                                "args": null,
                                "concreteType": "Attachment",
                                "plural": false,
                                "selections": (v7/*: any*/)
                              },
                              (v3/*: any*/)
                            ]
                          },
                          {
                            "kind": "ScalarField",
                            "alias": "system",
                            "name": "systemMessage",
                            "args": null,
                            "storageKey": null
                          },
                          {
                            "kind": "LinkedField",
                            "alias": null,
                            "name": "media",
                            "storageKey": null,
                            "args": null,
                            "concreteType": "Attachment",
                            "plural": true,
                            "selections": [
                              (v6/*: any*/),
                              {
                                "kind": "ScalarField",
                                "alias": null,
                                "name": "type",
                                "args": null,
                                "storageKey": null
                              }
                            ]
                          },
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "createdAt",
                            "args": null,
                            "storageKey": null
                          },
                          (v3/*: any*/),
                          (v2/*: any*/)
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
                "name": "messages",
                "args": (v4/*: any*/),
                "handle": "connection",
                "key": "Chat_messages",
                "filters": null
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "listing",
                "storageKey": null,
                "args": null,
                "concreteType": "Listing",
                "plural": false,
                "selections": [
                  (v3/*: any*/),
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
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "title",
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
                    "selections": (v8/*: any*/)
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
                    "name": "inventory",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "currency",
                    "args": null,
                    "storageKey": null
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "receiver",
                "storageKey": null,
                "args": null,
                "concreteType": "User",
                "plural": false,
                "selections": [
                  (v3/*: any*/),
                  (v5/*: any*/),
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
                    "name": "lastActive",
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
              }
            ]
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "ChatPaginationQuery",
    "id": null,
    "text": "query ChatPaginationQuery(\n  $count: Int!\n  $cursor: String\n  $chatId: ID!\n) {\n  node(id: $chatId) {\n    __typename\n    ... on Chat {\n      ...Chat_chat_1G22uz\n    }\n    id\n  }\n}\n\nfragment Accessory_listing on Listing {\n  id\n  soldOut\n  acceptsOffers\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment ChatHeader_chat on Chat {\n  id\n  receiver {\n    id\n    username\n    name\n    lastActive\n    ...Avatar_user\n  }\n  listing {\n    ...ListingRow_listing\n    id\n  }\n}\n\nfragment Chat_chat_1G22uz on Chat {\n  id\n  messages(first: $count, after: $cursor) {\n    edges {\n      node {\n        _id: uuid\n        text: content\n        user: sender {\n          _id: id\n          username\n          avatar {\n            url\n          }\n          id\n        }\n        system: systemMessage\n        media {\n          url\n          type\n        }\n        createdAt\n        id\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n  listing {\n    ...Accessory_listing\n    id\n  }\n  ...ChatHeader_chat\n}\n\nfragment ListingRow_listing on Listing {\n  id\n  title\n  compareAtPrice {\n    formatted\n    cents\n    free\n  }\n  price {\n    formatted\n    cents\n    free\n  }\n  thumbnails: media(variant: small) {\n    url\n  }\n  inventory\n  soldOut\n  currency\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'da1635e1b668fc6c79a0dcfefea082d8';
export default node;
