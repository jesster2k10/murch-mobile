/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DetailListingShop_listing = {
    readonly id: string;
    readonly user: {
        readonly id: string;
        readonly name: string | null;
        readonly username: string | null;
        readonly listingsCount: number | null;
        readonly isFollowing: boolean | null;
        readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    };
    readonly " $refType": "DetailListingShop_listing";
};
export type DetailListingShop_listing$data = DetailListingShop_listing;
export type DetailListingShop_listing$key = {
    readonly " $data"?: DetailListingShop_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListingShop_listing">;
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
  "name": "DetailListingShop_listing",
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
        (v0/*: any*/),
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
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "listingsCount",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "isFollowing",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "FragmentSpread",
          "name": "Avatar_user",
          "args": null
        }
      ]
    }
  ]
};
})();
(node as any).hash = '507f603ff8ad01dc7524233ac43a5c50';
export default node;
