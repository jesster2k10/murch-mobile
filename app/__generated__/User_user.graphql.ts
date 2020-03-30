/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type User_user = {
    readonly id: string;
    readonly username: string | null;
    readonly shop: {
        readonly listings: {
            readonly nodes: ReadonlyArray<{
                readonly " $fragmentRefs": FragmentRefs<"ListingGridItem_listing">;
            } | null> | null;
        };
    } | null;
    readonly " $fragmentRefs": FragmentRefs<"UserHeader_user" | "Avatar_user">;
    readonly " $refType": "User_user";
};
export type User_user$data = User_user;
export type User_user$key = {
    readonly " $data"?: User_user$data;
    readonly " $fragmentRefs": FragmentRefs<"User_user">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "User_user",
  "type": "User",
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
      "name": "username",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "shop",
      "storageKey": null,
      "args": null,
      "concreteType": "Shop",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "listings",
          "storageKey": null,
          "args": null,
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
                {
                  "kind": "FragmentSpread",
                  "name": "ListingGridItem_listing",
                  "args": null
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "FragmentSpread",
      "name": "UserHeader_user",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "Avatar_user",
      "args": null
    }
  ]
};
(node as any).hash = 'f5abb143a975e3e7a4a2a7d1392626e2';
export default node;
