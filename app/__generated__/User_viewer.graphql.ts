/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type User_viewer = {
    readonly id: string;
    readonly " $refType": "User_viewer";
};
export type User_viewer$data = User_viewer;
export type User_viewer$key = {
    readonly " $data"?: User_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"User_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "User_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "id",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '36ff842f70b520a9a170e1edc6422d70';
export default node;
