/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingItemTopBar_listing = {
    readonly id: string;
    readonly user: {
        readonly id: string;
        readonly username: string | null;
        readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    };
    readonly bookmarked: boolean;
    readonly " $refType": "ListingItemTopBar_listing";
};
export type ListingItemTopBar_listing$data = ListingItemTopBar_listing;
export type ListingItemTopBar_listing$key = {
    readonly " $data"?: ListingItemTopBar_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingItemTopBar_listing">;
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
  "name": "ListingItemTopBar_listing",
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
          "name": "username",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "FragmentSpread",
          "name": "Avatar_user",
          "args": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "bookmarked",
      "args": null,
      "storageKey": null
    }
  ]
};
})();
(node as any).hash = '67a3f7c5ae361ebfad1ddbcf27e271e7';
export default node;
