/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type DetailListingDescription_listing = {
    readonly id: string;
    readonly title: string;
    readonly brand: {
        readonly id: string;
        readonly name: string;
    } | null;
    readonly categories: ReadonlyArray<{
        readonly id: string;
        readonly name: string;
    }> | null;
    readonly price: {
        readonly cents: number;
        readonly formatted: string;
    } | null;
    readonly currency: Currency;
    readonly compareAtPrice: {
        readonly cents: number;
        readonly formatted: string;
    } | null;
    readonly priceVaries: boolean;
    readonly description: string;
    readonly createdAt: unknown | null;
    readonly tags: ReadonlyArray<string> | null;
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
},
v1 = [
  (v0/*: any*/),
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "name",
    "args": null,
    "storageKey": null
  }
],
v2 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "cents",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "formatted",
    "args": null,
    "storageKey": null
  }
];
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
      "name": "brand",
      "storageKey": null,
      "args": null,
      "concreteType": "Brand",
      "plural": false,
      "selections": (v1/*: any*/)
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "categories",
      "storageKey": null,
      "args": null,
      "concreteType": "Category",
      "plural": true,
      "selections": (v1/*: any*/)
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "price",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v2/*: any*/)
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "currency",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "compareAtPrice",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v2/*: any*/)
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
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "tags",
      "args": null,
      "storageKey": null
    }
  ]
};
})();
(node as any).hash = '22f08429a5d8cbd4bfdb1f13f19ed0e2';
export default node;
