/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserHeader_user = {
    readonly id: string;
    readonly bio: string | null;
    readonly name: string | null;
    readonly username: string | null;
    readonly isFollowing: boolean | null;
    readonly shop: {
        readonly id: string;
        readonly vacationUntill: unknown | null;
        readonly vacationEnabled: boolean | null;
        readonly vacationMessage: string | null;
    } | null;
    readonly followingCount: number | null;
    readonly followersCount: number | null;
    readonly listingsCount: number | null;
    readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    readonly " $refType": "UserHeader_user";
};
export type UserHeader_user$data = UserHeader_user;
export type UserHeader_user$key = {
    readonly " $data"?: UserHeader_user$data;
    readonly " $fragmentRefs": FragmentRefs<"UserHeader_user">;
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
  "name": "UserHeader_user",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "bio",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "isFollowing",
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
        (v0/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "vacationUntill",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "vacationEnabled",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "vacationMessage",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "followingCount",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "followersCount",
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
      "kind": "FragmentSpread",
      "name": "Avatar_user",
      "args": null
    }
  ]
};
})();
(node as any).hash = '611a81fff687dc408763b79f97f53fdc';
export default node;
