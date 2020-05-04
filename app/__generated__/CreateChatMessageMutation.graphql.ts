/* tslint:disable */
/* eslint-disable */
/* @relayHash 502bd0ac107570f7dbc18d8f66e53e48 */

import { ConcreteRequest } from "relay-runtime";
export type AttachmentContent = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type CreateChatMessageMutationVariables = {
    content?: string | null;
    uuid?: unknown | null;
    chatId: string;
    blobIds?: Array<string> | null;
};
export type CreateChatMessageMutationResponse = {
    readonly createChatMessage: {
        readonly chat: {
            readonly id: string;
            readonly lastMessage: {
                readonly content: string;
                readonly read: boolean | null;
            } | null;
            readonly lastActive: unknown | null;
        } | null;
        readonly chatMessageEdge: {
            readonly node: {
                readonly _id: string | null;
                readonly text: string;
                readonly user: {
                    readonly _id: string;
                    readonly username: string | null;
                    readonly avatar: {
                        readonly url: string;
                    } | null;
                } | null;
                readonly system: boolean;
                readonly media: ReadonlyArray<{
                    readonly url: string;
                    readonly type: AttachmentContent;
                }> | null;
                readonly createdAt: unknown | null;
            } | null;
        } | null;
        readonly errors: {
            readonly details: unknown;
            readonly fullMessages: ReadonlyArray<string>;
        } | null;
    } | null;
};
export type CreateChatMessageMutation = {
    readonly response: CreateChatMessageMutationResponse;
    readonly variables: CreateChatMessageMutationVariables;
};



/*
mutation CreateChatMessageMutation(
  $content: String
  $uuid: Uuid
  $chatId: ID!
  $blobIds: [String!]
) {
  createChatMessage(input: {content: $content, chatId: $chatId, uuid: $uuid, blobIds: $blobIds}) {
    chat {
      id
      lastMessage {
        content
        read
        id
      }
      lastActive: updatedAt
    }
    chatMessageEdge {
      node {
        _id: uuid
        text: content
        user: sender {
          _id: id
          username: name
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
      }
    }
    errors {
      details
      fullMessages
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "content",
    "type": "String",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "uuid",
    "type": "Uuid",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "chatId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "blobIds",
    "type": "[String!]",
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
        "name": "blobIds",
        "variableName": "blobIds"
      },
      {
        "kind": "Variable",
        "name": "chatId",
        "variableName": "chatId"
      },
      {
        "kind": "Variable",
        "name": "content",
        "variableName": "content"
      },
      {
        "kind": "Variable",
        "name": "uuid",
        "variableName": "uuid"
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
  "kind": "ScalarField",
  "alias": null,
  "name": "content",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "read",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": "lastActive",
  "name": "updatedAt",
  "args": null,
  "storageKey": null
},
v6 = {
  "kind": "ScalarField",
  "alias": "_id",
  "name": "uuid",
  "args": null,
  "storageKey": null
},
v7 = {
  "kind": "ScalarField",
  "alias": "text",
  "name": "content",
  "args": null,
  "storageKey": null
},
v8 = {
  "kind": "ScalarField",
  "alias": "_id",
  "name": "id",
  "args": null,
  "storageKey": null
},
v9 = {
  "kind": "ScalarField",
  "alias": "username",
  "name": "name",
  "args": null,
  "storageKey": null
},
v10 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
},
v11 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "avatar",
  "storageKey": null,
  "args": null,
  "concreteType": "Attachment",
  "plural": false,
  "selections": [
    (v10/*: any*/)
  ]
},
v12 = {
  "kind": "ScalarField",
  "alias": "system",
  "name": "systemMessage",
  "args": null,
  "storageKey": null
},
v13 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "media",
  "storageKey": null,
  "args": null,
  "concreteType": "Attachment",
  "plural": true,
  "selections": [
    (v10/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "type",
      "args": null,
      "storageKey": null
    }
  ]
},
v14 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "createdAt",
  "args": null,
  "storageKey": null
},
v15 = {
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
      "name": "details",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "fullMessages",
      "args": null,
      "storageKey": null
    }
  ]
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CreateChatMessageMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createChatMessage",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateChatMessagePayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "chat",
            "storageKey": null,
            "args": null,
            "concreteType": "Chat",
            "plural": false,
            "selections": [
              (v2/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "lastMessage",
                "storageKey": null,
                "args": null,
                "concreteType": "ChatMessage",
                "plural": false,
                "selections": [
                  (v3/*: any*/),
                  (v4/*: any*/)
                ]
              },
              (v5/*: any*/)
            ]
          },
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "chatMessageEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "ChatMessageEdge",
            "plural": false,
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
                  (v6/*: any*/),
                  (v7/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": "user",
                    "name": "sender",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "User",
                    "plural": false,
                    "selections": [
                      (v8/*: any*/),
                      (v9/*: any*/),
                      (v11/*: any*/)
                    ]
                  },
                  (v12/*: any*/),
                  (v13/*: any*/),
                  (v14/*: any*/)
                ]
              }
            ]
          },
          (v15/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateChatMessageMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createChatMessage",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateChatMessagePayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "chat",
            "storageKey": null,
            "args": null,
            "concreteType": "Chat",
            "plural": false,
            "selections": [
              (v2/*: any*/),
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "lastMessage",
                "storageKey": null,
                "args": null,
                "concreteType": "ChatMessage",
                "plural": false,
                "selections": [
                  (v3/*: any*/),
                  (v4/*: any*/),
                  (v2/*: any*/)
                ]
              },
              (v5/*: any*/)
            ]
          },
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "chatMessageEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "ChatMessageEdge",
            "plural": false,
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
                  (v6/*: any*/),
                  (v7/*: any*/),
                  {
                    "kind": "LinkedField",
                    "alias": "user",
                    "name": "sender",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "User",
                    "plural": false,
                    "selections": [
                      (v8/*: any*/),
                      (v9/*: any*/),
                      (v11/*: any*/),
                      (v2/*: any*/)
                    ]
                  },
                  (v12/*: any*/),
                  (v13/*: any*/),
                  (v14/*: any*/),
                  (v2/*: any*/)
                ]
              }
            ]
          },
          (v15/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "CreateChatMessageMutation",
    "id": null,
    "text": "mutation CreateChatMessageMutation(\n  $content: String\n  $uuid: Uuid\n  $chatId: ID!\n  $blobIds: [String!]\n) {\n  createChatMessage(input: {content: $content, chatId: $chatId, uuid: $uuid, blobIds: $blobIds}) {\n    chat {\n      id\n      lastMessage {\n        content\n        read\n        id\n      }\n      lastActive: updatedAt\n    }\n    chatMessageEdge {\n      node {\n        _id: uuid\n        text: content\n        user: sender {\n          _id: id\n          username: name\n          avatar {\n            url\n          }\n          id\n        }\n        system: systemMessage\n        media {\n          url\n          type\n        }\n        createdAt\n        id\n      }\n    }\n    errors {\n      details\n      fullMessages\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'dd6f643b276a120160bdc69ad08a25ca';
export default node;
