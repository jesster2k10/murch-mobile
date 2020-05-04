/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AttachmentContent = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type Chat_chat = {
    readonly id: string;
    readonly messages: {
        readonly edges: ReadonlyArray<{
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
        } | null> | null;
    } | null;
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"Accessory_listing">;
    };
    readonly " $fragmentRefs": FragmentRefs<"ChatHeader_chat">;
    readonly " $refType": "Chat_chat";
};
export type Chat_chat$data = Chat_chat;
export type Chat_chat$key = {
    readonly " $data"?: Chat_chat$data;
    readonly " $fragmentRefs": FragmentRefs<"Chat_chat">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "Chat_chat",
  "type": "Chat",
  "metadata": {
    "connection": [
      {
        "count": "count",
        "cursor": "cursor",
        "direction": "forward",
        "path": [
          "messages"
        ]
      }
    ]
  },
  "argumentDefinitions": [
    {
      "kind": "LocalArgument",
      "name": "count",
      "type": "Int",
      "defaultValue": 10
    },
    {
      "kind": "LocalArgument",
      "name": "cursor",
      "type": "String",
      "defaultValue": null
    }
  ],
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "id",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": "messages",
      "name": "__Chat_messages_connection",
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
                        (v0/*: any*/)
                      ]
                    }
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
                    (v0/*: any*/),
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
      "kind": "LinkedField",
      "alias": null,
      "name": "listing",
      "storageKey": null,
      "args": null,
      "concreteType": "Listing",
      "plural": false,
      "selections": [
        {
          "kind": "FragmentSpread",
          "name": "Accessory_listing",
          "args": null
        }
      ]
    },
    {
      "kind": "FragmentSpread",
      "name": "ChatHeader_chat",
      "args": null
    }
  ]
};
})();
(node as any).hash = '1a97cd144c25f9a5297ae344fcc77a27';
export default node;
