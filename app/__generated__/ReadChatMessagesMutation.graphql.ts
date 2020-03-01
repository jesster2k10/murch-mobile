/* tslint:disable */
/* eslint-disable */
/* @relayHash 8b10518c61de64de8885f471eccc5941 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ReadChatMessagesMutationVariables = {
    chatId: string;
};
export type ReadChatMessagesMutationResponse = {
    readonly readChatMessages: {
        readonly chat: {
            readonly " $fragmentRefs": FragmentRefs<"InboxListItem_chat">;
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
      ...InboxListItem_chat
      id
    }
  }
}

fragment InboxListItem_chat on Chat {
  id
  typing
  listing {
    title
    thumbnails: media(variant: thumb) {
      url
    }
    id
  }
  receiver {
    id
    name
    username
    avatar
  }
  lastMessage {
    content
    read
    id
  }
  lastActive: updatedAt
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
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "ReadChatMessagesMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "readChatMessages",
        "storageKey": null,
        "args": (v1/*: any*/),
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
              {
                "kind": "FragmentSpread",
                "name": "InboxListItem_chat",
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
    "name": "ReadChatMessagesMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "readChatMessages",
        "storageKey": null,
        "args": (v1/*: any*/),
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
              (v2/*: any*/),
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "typing",
                "args": null,
                "storageKey": null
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
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "title",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "LinkedField",
                    "alias": "thumbnails",
                    "name": "media",
                    "storageKey": "media(variant:\"thumb\")",
                    "args": [
                      {
                        "kind": "Literal",
                        "name": "variant",
                        "value": "thumb"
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
                  (v2/*: any*/)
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
                  (v2/*: any*/),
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
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "avatar",
                    "args": null,
                    "storageKey": null
                  }
                ]
              },
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "lastMessage",
                "storageKey": null,
                "args": null,
                "concreteType": "ChatMessage",
                "plural": false,
                "selections": [
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "content",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "read",
                    "args": null,
                    "storageKey": null
                  },
                  (v2/*: any*/)
                ]
              },
              {
                "kind": "ScalarField",
                "alias": "lastActive",
                "name": "updatedAt",
                "args": null,
                "storageKey": null
              }
            ]
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "ReadChatMessagesMutation",
    "id": null,
    "text": "mutation ReadChatMessagesMutation(\n  $chatId: ID!\n) {\n  readChatMessages(input: {chatId: $chatId}) {\n    chat {\n      ...InboxListItem_chat\n      id\n    }\n  }\n}\n\nfragment InboxListItem_chat on Chat {\n  id\n  typing\n  listing {\n    title\n    thumbnails: media(variant: thumb) {\n      url\n    }\n    id\n  }\n  receiver {\n    id\n    name\n    username\n    avatar\n  }\n  lastMessage {\n    content\n    read\n    id\n  }\n  lastActive: updatedAt\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '9bbe03ba4489e042389a27d03025a0e0';
export default node;
