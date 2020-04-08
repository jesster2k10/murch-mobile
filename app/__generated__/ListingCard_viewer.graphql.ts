/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingCard_viewer = {
    readonly id: string;
    readonly " $refType": "ListingCard_viewer";
};
export type ListingCard_viewer$data = ListingCard_viewer;
export type ListingCard_viewer$key = {
    readonly " $data"?: ListingCard_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingCard_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "ListingCard_viewer",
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
(node as any).hash = '5a583c222c36529c0e94e2156e3d22e4';
export default node;
