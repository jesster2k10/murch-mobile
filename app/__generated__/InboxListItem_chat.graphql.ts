/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type InboxListItem_chat = {
    readonly id: string;
    readonly typing: boolean | null;
    readonly listing: {
        readonly title: string;
        readonly thumbnails: ReadonlyArray<{
            readonly url: string;
        }>;
    };
    readonly receiver: {
        readonly id: string;
        readonly name: string | null;
        readonly username: string | null;
        readonly avatar: string | null;
    };
    readonly lastMessage: {
        readonly content: string;
        readonly read: boolean | null;
    } | null;
    readonly lastActive: unknown | null;
    readonly " $refType": "InboxListItem_chat";
};
export type InboxListItem_chat$data = InboxListItem_chat;
export type InboxListItem_chat$key = {
    readonly " $data"?: InboxListItem_chat$data;
    readonly " $fragmentRefs": FragmentRefs<"InboxListItem_chat">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "InboxListItem_chat",
  "type": "Chat",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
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
        (v0/*: any*/),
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
        }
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
};
})();
(node as any).hash = 'a0917dd450deffb5b2398778dc27c9f6';
export default node;
