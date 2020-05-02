/* tslint:disable */
/* eslint-disable */
/* @relayHash 2abd795700fd65ff597338077d6c824c */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CreateChatMutationVariables = {
    listingId: string;
};
export type CreateChatMutationResponse = {
    readonly createChat: {
        readonly chatEdge: {
            readonly node: {
                readonly " $fragmentRefs": FragmentRefs<"InboxListItem_chat">;
            } | null;
        } | null;
        readonly errors: {
            readonly details: unknown;
            readonly fullMessages: ReadonlyArray<string>;
        } | null;
    } | null;
};
export type CreateChatMutation = {
    readonly response: CreateChatMutationResponse;
    readonly variables: CreateChatMutationVariables;
};



/*
mutation CreateChatMutation(
  $listingId: ID!
) {
  createChat(input: {listingId: $listingId}) {
    chatEdge {
      node {
        ...InboxListItem_chat
        id
      }
    }
    errors {
      details
      fullMessages
    }
  }
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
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
    ...Avatar_user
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
    "name": "listingId",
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
        "name": "listingId",
        "variableName": "listingId"
      }
    ]
  }
],
v2 = {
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
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CreateChatMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createChat",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateChatPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "chatEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "ChatEdge",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "node",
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
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateChatMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createChat",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateChatPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "chatEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "ChatEdge",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "node",
                "storageKey": null,
                "args": null,
                "concreteType": "Chat",
                "plural": false,
                "selections": [
                  (v3/*: any*/),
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
                          (v4/*: any*/)
                        ]
                      },
                      (v3/*: any*/)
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
                        "name": "avatar",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "Attachment",
                        "plural": false,
                        "selections": [
                          (v4/*: any*/),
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
                      (v3/*: any*/)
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
          },
          (v2/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "CreateChatMutation",
    "id": null,
    "text": "mutation CreateChatMutation(\n  $listingId: ID!\n) {\n  createChat(input: {listingId: $listingId}) {\n    chatEdge {\n      node {\n        ...InboxListItem_chat\n        id\n      }\n    }\n    errors {\n      details\n      fullMessages\n    }\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment InboxListItem_chat on Chat {\n  id\n  typing\n  listing {\n    title\n    thumbnails: media(variant: thumb) {\n      url\n    }\n    id\n  }\n  receiver {\n    id\n    name\n    username\n    ...Avatar_user\n  }\n  lastMessage {\n    content\n    read\n    id\n  }\n  lastActive: updatedAt\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'f429f9922d504a4b42a1a1154591f2cd';
export default node;
