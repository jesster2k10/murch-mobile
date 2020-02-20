/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type User_user = {
    readonly id: string;
    readonly username: string | null;
    readonly name: string | null;
    readonly followingCount: number | null;
    readonly followersCount: number | null;
    readonly listingsCount: number | null;
    readonly isFollowing: boolean | null;
    readonly isFollower: boolean | null;
    readonly bio: string | null;
    readonly thumbAvatar: string | null;
    readonly avatar: string | null;
    readonly shop: {
        readonly id: string;
        readonly vacationUntill: unknown | null;
        readonly vacationEnabled: boolean | null;
        readonly vacationMessage: string | null;
        readonly announcement: string | null;
        readonly policyRefunds: string | null;
        readonly policyWelcome: string | null;
        readonly policyShipping: string | null;
        readonly policyAdditional: string | null;
        readonly listings: {
            readonly nodes: ReadonlyArray<{
                readonly " $fragmentRefs": FragmentRefs<"ListingGridItem_listing">;
            } | null> | null;
        };
    } | null;
    readonly " $refType": "User_user";
};
export type User_user$data = User_user;
export type User_user$key = {
    readonly " $data"?: User_user$data;
    readonly " $fragmentRefs": FragmentRefs<"User_user">;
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
  "name": "User_user",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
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
      "kind": "ScalarField",
      "alias": null,
      "name": "name",
      "args": null,
      "storageKey": null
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
      "kind": "ScalarField",
      "alias": null,
      "name": "isFollowing",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "isFollower",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "bio",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": "thumbAvatar",
      "name": "avatar",
      "args": [
        {
          "kind": "Literal",
          "name": "variant",
          "value": "thumb"
        }
      ],
      "storageKey": "avatar(variant:\"thumb\")"
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "avatar",
      "args": [
        {
          "kind": "Literal",
          "name": "variant",
          "value": "medium"
        }
      ],
      "storageKey": "avatar(variant:\"medium\")"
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
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "announcement",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyRefunds",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyWelcome",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyShipping",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyAdditional",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "listings",
          "storageKey": "listings(first:10)",
          "args": [
            {
              "kind": "Literal",
              "name": "first",
              "value": 10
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
    }
  ]
};
})();
(node as any).hash = '589eb4afeec6fc5fa93e96c6da658e03';
export default node;
