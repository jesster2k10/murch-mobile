/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type User_viewer = {
    readonly id: string;
    readonly " $fragmentRefs": FragmentRefs<"UserListings_viewer">;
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
    },
    {
      "kind": "FragmentSpread",
      "name": "UserListings_viewer",
      "args": null
    }
  ]
};
(node as any).hash = 'adfccf9e9bbf68dd8d91ded03e608cce';
export default node;
