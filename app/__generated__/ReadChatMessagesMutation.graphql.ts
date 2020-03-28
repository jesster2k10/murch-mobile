/* tslint:disable */
/* eslint-disable */
/* @relayHash 89c882e6d37d7b14b533d6d72c75e703 */

import { ConcreteRequest } from "relay-runtime";
export type ReadChatMessagesMutationVariables = {
    chatId: string;
};
export type ReadChatMessagesMutationResponse = {
    readonly readChatMessages: {
        readonly chat: {
            readonly id: string;
            readonly lastMessage: {
                readonly id: string;
                readonly read: boolean | null;
            } | null;
        };
    } | null;
};
export type ReadChatMessagesMutation = {
    readonly response: ReadChatMessagesMutationResponse;
    readonly variables: ReadChatMessagesMutationVariables;
};



/*
mutation ReadChatMessagesMutation(
  $chatId: ID!
) {
  readChatMessages(input: {chatId: $chatId}) {
    chat {
      id
      lastMessage {
        id
        read
      }
    }
  }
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
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v2 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "readChatMessages",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "chatId",
            "variableName": "chatId"
          }
        ]
      }
    ],
    "concreteType": "ReadChatMessagesPayload",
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
          (v1/*: any*/),
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "lastMessage",
            "storageKey": null,
            "args": null,
            "concreteType": "ChatMessage",
            "plural": false,
            "selections": [
              (v1/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "read",
                "args": null,
                "storageKey": null
              }
            ]
          }
        ]
      }
    ]
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ReadChatMessagesMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v2/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "ReadChatMessagesMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v2/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "ReadChatMessagesMutation",
    "id": null,
    "text": "mutation ReadChatMessagesMutation(\n  $chatId: ID!\n) {\n  readChatMessages(input: {chatId: $chatId}) {\n    chat {\n      id\n      lastMessage {\n        id\n        read\n      }\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'db0b8b534197243a7026f125acefde15';
export default node;
