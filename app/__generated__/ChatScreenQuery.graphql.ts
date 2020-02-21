/* tslint:disable */
/* eslint-disable */
/* @relayHash e2efa15702cce1e7460e2f2f5c045ffc */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ChatScreenQueryVariables = {
    chatId: string;
};
export type ChatScreenQueryResponse = {
    readonly node: {
        readonly " $fragmentRefs": FragmentRefs<"Chat_chat">;
    } | null;
};
export type ChatScreenQuery = {
    readonly response: ChatScreenQueryResponse;
    readonly variables: ChatScreenQueryVariables;
};



/*
query ChatScreenQuery(
  $chatId: ID!
) {
  node(id: $chatId) {
    __typename
    ... on Chat {
      ...Chat_chat
    }
    id
  }
}

fragment Chat_chat on Chat {
  receiver {
    id
    avatar
    username
    name
    lastActive
  }
  listing {
    ...ListingRow_listing
    id
  }
  messages {
    edges {
      node {
        _id: uuid
        text: content
        user: sender {
          _id: id
          username: name
          avatar
          id
        }
        system: systemMessage
        createdAt
        id
      }
    }
  }
}

fragment ListingRow_listing on Listing {
  id
  title
  compareAtPrice
  price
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
  "name": "id",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "avatar",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ChatScreenQuery",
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
                "args": null
              }
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "ChatScreenQuery",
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
            "type": "Chat",
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "receiver",
                "storageKey": null,
                "args": null,
                "concreteType": "User",
                "plural": false,
                "selections": [
                  (v2/*: any*/),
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
                    "name": "lastActive",
                    "args": null,
                    "storageKey": null
                  }
                ]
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
                  (v2/*: any*/),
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
                    "name": "compareAtPrice",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "price",
                    "args": null,
                    "storageKey": null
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
                    "selections": [
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "url",
                        "args": null,
                        "storageKey": null
                      }
                    ]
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
                    "name": "soldOut",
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
                "name": "messages",
                "storageKey": null,
                "args": null,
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
                              {
                                "kind": "ScalarField",
                                "alias": "username",
                                "name": "name",
                                "args": null,
                                "storageKey": null
                              },
                              (v3/*: any*/),
                              (v2/*: any*/)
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
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "createdAt",
                            "args": null,
                            "storageKey": null
                          },
                          (v2/*: any*/)
                        ]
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
    "name": "ChatScreenQuery",
    "id": null,
    "text": "query ChatScreenQuery(\n  $chatId: ID!\n) {\n  node(id: $chatId) {\n    __typename\n    ... on Chat {\n      ...Chat_chat\n    }\n    id\n  }\n}\n\nfragment Chat_chat on Chat {\n  receiver {\n    id\n    avatar\n    username\n    name\n    lastActive\n  }\n  listing {\n    ...ListingRow_listing\n    id\n  }\n  messages {\n    edges {\n      node {\n        _id: uuid\n        text: content\n        user: sender {\n          _id: id\n          username: name\n          avatar\n          id\n        }\n        system: systemMessage\n        createdAt\n        id\n      }\n    }\n  }\n}\n\nfragment ListingRow_listing on Listing {\n  id\n  title\n  compareAtPrice\n  price\n  thumbnails: media(variant: small) {\n    url\n  }\n  inventory\n  soldOut\n  currency\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '6bb74efa6ff3236ec98e3c94ae3bbdf6';
export default node;
