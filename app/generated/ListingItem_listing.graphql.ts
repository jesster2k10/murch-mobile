/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingItem_listing = {
    readonly id: string;
    readonly title: string;
    readonly description: string;
    readonly " $refType": "ListingItem_listing";
};
export type ListingItem_listing$data = ListingItem_listing;
export type ListingItem_listing$key = {
    readonly " $data"?: ListingItem_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingItem_listing">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "ListingItem_listing",
  "type": "Listing",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "title",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "description",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '6064c07f4d0c33312fb9a1d16f0c7a2b';
export default node;
