/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingItemActions_listing = {
    readonly id: string;
    readonly user: {
        readonly id: string;
    };
    readonly liked: boolean;
    readonly soldOut: boolean;
    readonly " $refType": "ListingItemActions_listing";
};
export type ListingItemActions_listing$data = ListingItemActions_listing;
export type ListingItemActions_listing$key = {
    readonly " $data"?: ListingItemActions_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingItemActions_listing">;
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
  "name": "ListingItemActions_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "user",
      "storageKey": null,
      "args": null,
      "concreteType": "User",
      "plural": false,
      "selections": [
        (v0/*: any*/)
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "liked",
      "args": null,
      "storageKey": null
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
})();
(node as any).hash = 'd3bc80eda09e3bbddcf395f5bbe62c7e';
export default node;
