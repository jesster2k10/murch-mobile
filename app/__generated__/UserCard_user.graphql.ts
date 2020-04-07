/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserCard_user = {
    readonly id: string;
    readonly name: string | null;
    readonly username: string | null;
    readonly listings: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly " $fragmentRefs": FragmentRefs<"ListingGridItem_listing">;
        } | null> | null;
    } | null;
    readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    readonly " $refType": "UserCard_user";
};
export type UserCard_user$data = UserCard_user;
export type UserCard_user$key = {
    readonly " $data"?: UserCard_user$data;
    readonly " $fragmentRefs": FragmentRefs<"UserCard_user">;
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
  "name": "UserCard_user",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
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
      "kind": "LinkedField",
      "alias": null,
      "name": "listings",
      "storageKey": "listings(first:6)",
      "args": [
        {
          "kind": "Literal",
          "name": "first",
          "value": 6
        }
      ],
      "concreteType": "ListingConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "nodes",
          "storageKey": null,
          "args": null,
          "concreteType": "Listing",
          "plural": true,
          "selections": [
            (v0/*: any*/),
            {
              "kind": "FragmentSpread",
              "name": "ListingGridItem_listing",
              "args": null
            }
          ]
        }
      ]
    },
    {
      "kind": "FragmentSpread",
      "name": "Avatar_user",
      "args": null
    }
  ]
};
})();
(node as any).hash = '1aff413dc5c5e1f9316e603d2fb47f60';
export default node;
