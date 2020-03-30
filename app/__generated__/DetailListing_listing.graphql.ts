/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListing_listing = {
    readonly id: string;
    readonly title: string;
    readonly " $fragmentRefs": FragmentRefs<"DetailListingActions_listing" | "DetailListingDescription_listing" | "DetailListingRelatedItems_listing" | "DetailListingShop_listing" | "DetailListingFooter_listing" | "ListingItemMedia_listing">;
    readonly " $refType": "DetailListing_listing";
};
export type DetailListing_listing$data = DetailListing_listing;
export type DetailListing_listing$key = {
    readonly " $data"?: DetailListing_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListing_listing">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "DetailListing_listing",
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
      "kind": "FragmentSpread",
      "name": "DetailListingActions_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "DetailListingDescription_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "DetailListingRelatedItems_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "DetailListingShop_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "DetailListingFooter_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingItemMedia_listing",
      "args": null
    }
  ]
};
(node as any).hash = '8b5a14ea9cb66afd4beba3572d46086e';
export default node;
