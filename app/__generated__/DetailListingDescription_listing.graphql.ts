/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type DetailListingDescription_listing = {
    readonly id: string;
    readonly title: string;
    readonly categories: ReadonlyArray<{
        readonly id: string;
        readonly name: string;
    }> | null;
    readonly price: number;
    readonly currency: Currency;
    readonly compareAtPrice: number | null;
    readonly priceVaries: boolean;
    readonly description: string;
    readonly createdAt: unknown | null;
    readonly " $refType": "DetailListingDescription_listing";
};
export type DetailListingDescription_listing$data = DetailListingDescription_listing;
export type DetailListingDescription_listing$key = {
    readonly " $data"?: DetailListingDescription_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListingDescription_listing">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "DetailListingDescription_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "title",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "categories",
      "storageKey": null,
      "args": null,
      "concreteType": "Category",
      "plural": true,
      "selections": [
        (v0/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "name",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "price",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "currency",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "compareAtPrice",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "priceVaries",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "description",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "createdAt",
      "args": null,
      "storageKey": null
    }
  ]
};
})();
(node as any).hash = '59755e86d4a4f10995612327b8a5e1b1';
export default node;
