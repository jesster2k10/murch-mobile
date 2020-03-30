/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingItemLikes_listing = {
    readonly id: string;
    readonly likesCount: number | null;
    readonly likes: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly username: string | null;
            readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
        } | null> | null;
    } | null;
    readonly " $refType": "ListingItemLikes_listing";
};
export type ListingItemLikes_listing$data = ListingItemLikes_listing;
export type ListingItemLikes_listing$key = {
    readonly " $data"?: ListingItemLikes_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingItemLikes_listing">;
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
  "name": "ListingItemLikes_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "likesCount",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "likes",
      "storageKey": "likes(first:2)",
      "args": [
        {
          "kind": "Literal",
          "name": "first",
          "value": 2
        }
      ],
      "concreteType": "UserConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "nodes",
          "storageKey": null,
          "args": null,
          "concreteType": "User",
          "plural": true,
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
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'bdf0db8ad96d186fb1d04f66ae3b6564';
export default node;
