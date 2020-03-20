/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListing_viewer = {
    readonly id: string;
    readonly " $refType": "DetailListing_viewer";
};
export type DetailListing_viewer$data = DetailListing_viewer;
export type DetailListing_viewer$key = {
    readonly " $data"?: DetailListing_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListing_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "DetailListing_viewer",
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
(node as any).hash = '0d56fd68b3297f22979f6460be64ec0e';
export default node;
