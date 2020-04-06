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



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "UserCard_user",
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
    },
    {
      "kind": "FragmentSpread",
      "name": "Avatar_user",
      "args": null
    }
  ]
};
(node as any).hash = '20e584a1728037059afce4e989f0d1c6';
export default node;
