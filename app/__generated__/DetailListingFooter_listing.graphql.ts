/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListingFooter_listing = {
    readonly user: {
        readonly id: string;
    };
    readonly soldOut: boolean;
    readonly " $refType": "DetailListingFooter_listing";
};
export type DetailListingFooter_listing$data = DetailListingFooter_listing;
export type DetailListingFooter_listing$key = {
    readonly " $data"?: DetailListingFooter_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListingFooter_listing">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "DetailListingFooter_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "user",
      "storageKey": null,
      "args": null,
      "concreteType": "User",
      "plural": false,
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "id",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "soldOut",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '0e2e88c9d6ffb384a97bd96febb36f59';
export default node;
