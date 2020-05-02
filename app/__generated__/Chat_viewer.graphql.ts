/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Chat_viewer = {
    readonly _id: string;
    readonly username: string | null;
    readonly avatar: {
        readonly url: string;
    } | null;
    readonly " $refType": "Chat_viewer";
};
export type Chat_viewer$data = Chat_viewer;
export type Chat_viewer$key = {
    readonly " $data"?: Chat_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"Chat_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Chat_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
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
};
(node as any).hash = 'bab84084cc6cf3bd4876b5e23a9c72a5';
export default node;
