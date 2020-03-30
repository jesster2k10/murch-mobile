/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ChatHeader_chat = {
    readonly id: string;
    readonly receiver: {
        readonly id: string;
        readonly username: string | null;
        readonly name: string | null;
        readonly lastActive: unknown;
        readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    };
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"ListingRow_listing">;
    };
    readonly " $refType": "ChatHeader_chat";
};
export type ChatHeader_chat$data = ChatHeader_chat;
export type ChatHeader_chat$key = {
    readonly " $data"?: ChatHeader_chat$data;
    readonly " $fragmentRefs": FragmentRefs<"ChatHeader_chat">;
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
  "name": "ChatHeader_chat",
  "type": "Chat",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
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
        },
        {
          "kind": "FragmentSpread",
          "name": "Avatar_user",
          "args": null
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
    }
  ]
};
})();
(node as any).hash = '3d615587c9ef4a706409d49cbbd8d406';
export default node;
