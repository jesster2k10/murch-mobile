/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Chat_chat = {
    readonly receiver: {
        readonly id: string;
        readonly avatar: string | null;
        readonly username: string | null;
        readonly name: string | null;
        readonly lastActive: unknown;
    };
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"ListingRow_listing">;
    };
    readonly messages: {
        readonly edges: ReadonlyArray<{
            readonly node: {
                readonly _id: string | null;
                readonly text: string;
                readonly user: {
                    readonly _id: string;
                    readonly username: string | null;
                    readonly avatar: string | null;
                };
                readonly system: boolean;
                readonly createdAt: unknown | null;
            } | null;
        } | null> | null;
    } | null;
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
  "name": "avatar",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "Chat_chat",
  "type": "Chat",
  "metadata": null,
  "argumentDefinitions": [],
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
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "id",
          "args": null,
          "storageKey": null
        },
        (v0/*: any*/),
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
        {
          "kind": "FragmentSpread",
          "name": "ListingRow_listing",
          "args": null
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
                    (v0/*: any*/)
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
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = '3d33e0ef934955a4cd92235553d5a19a';
export default node;
