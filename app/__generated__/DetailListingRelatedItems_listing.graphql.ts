/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListingRelatedItems_listing = {
    readonly id: string;
    readonly title: string;
    readonly user: {
        readonly name: string | null;
        readonly username: string | null;
    };
    readonly shop: {
        readonly id: string;
        readonly user: {
            readonly name: string | null;
            readonly username: string | null;
        };
        readonly listings: {
            readonly nodes: ReadonlyArray<{
                readonly " $fragmentRefs": FragmentRefs<"ListingCard_listing">;
            } | null> | null;
        };
    };
    readonly similarListings: {
        readonly nodes: ReadonlyArray<{
            readonly " $fragmentRefs": FragmentRefs<"ListingCard_listing">;
        } | null> | null;
    } | null;
    readonly " $refType": "DetailListingRelatedItems_listing";
};
export type DetailListingRelatedItems_listing$data = DetailListingRelatedItems_listing;
export type DetailListingRelatedItems_listing$key = {
    readonly " $data"?: DetailListingRelatedItems_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListingRelatedItems_listing">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = {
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
      "name": "name",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "username",
      "args": null,
      "storageKey": null
    }
  ]
},
v2 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "nodes",
    "storageKey": null,
    "args": null,
    "concreteType": "Listing",
    "plural": true,
    "selections": [
      {
        "kind": "FragmentSpread",
        "name": "ListingCard_listing",
        "args": null
      }
    ]
  }
];
return {
  "kind": "Fragment",
  "name": "DetailListingRelatedItems_listing",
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
    (v1/*: any*/),
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "shop",
      "storageKey": null,
      "args": null,
      "concreteType": "Shop",
      "plural": false,
      "selections": [
        (v0/*: any*/),
        (v1/*: any*/),
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "listings",
          "storageKey": null,
          "args": null,
          "concreteType": "ListingConnection",
          "plural": false,
          "selections": (v2/*: any*/)
        }
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "similarListings",
      "storageKey": null,
      "args": null,
      "concreteType": "ListingConnection",
      "plural": false,
      "selections": (v2/*: any*/)
    }
  ]
};
})();
(node as any).hash = 'c7c98411e5dd09c82f0ddb853036f8ad';
export default node;
