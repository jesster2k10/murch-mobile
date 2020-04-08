/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserListings_user = {
    readonly username: string | null;
    readonly shop: {
        readonly listings: {
            readonly nodes: ReadonlyArray<{
                readonly " $fragmentRefs": FragmentRefs<"ListingCard_listing">;
            } | null> | null;
        };
    } | null;
    readonly " $refType": "UserListings_user";
};
export type UserListings_user$data = UserListings_user;
export type UserListings_user$key = {
    readonly " $data"?: UserListings_user$data;
    readonly " $fragmentRefs": FragmentRefs<"UserListings_user">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "UserListings_user",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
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
                  "name": "ListingCard_listing",
                  "args": null
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
(node as any).hash = 'c5042f8d6b5b154082aca95d3536a345';
export default node;
