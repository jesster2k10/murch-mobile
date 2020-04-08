/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListing_viewer = {
    readonly id: string;
    readonly " $fragmentRefs": FragmentRefs<"ListingCard_viewer">;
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
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingCard_viewer",
      "args": null
    }
  ]
};
(node as any).hash = 'f6492b9bd38309e8d9622c2f2f7dc571';
export default node;
