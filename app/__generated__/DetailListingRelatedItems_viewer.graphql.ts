/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListingRelatedItems_viewer = {
    readonly " $fragmentRefs": FragmentRefs<"ListingCard_viewer">;
    readonly " $refType": "DetailListingRelatedItems_viewer";
};
export type DetailListingRelatedItems_viewer$data = DetailListingRelatedItems_viewer;
export type DetailListingRelatedItems_viewer$key = {
    readonly " $data"?: DetailListingRelatedItems_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListingRelatedItems_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "DetailListingRelatedItems_viewer",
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
(node as any).hash = 'b991d1e91df79db0e002ca705d573006';
export default node;
