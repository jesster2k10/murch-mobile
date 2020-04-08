/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserListings_viewer = {
    readonly " $fragmentRefs": FragmentRefs<"ListingCard_viewer">;
    readonly " $refType": "UserListings_viewer";
};
export type UserListings_viewer$data = UserListings_viewer;
export type UserListings_viewer$key = {
    readonly " $data"?: UserListings_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"UserListings_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "UserListings_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "FragmentSpread",
      "name": "ListingCard_viewer",
      "args": null
    }
  ]
};
(node as any).hash = '743eda776e321e1255f54ed8b5ca4de0';
export default node;
