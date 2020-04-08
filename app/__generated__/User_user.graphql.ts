/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type User_user = {
    readonly id: string;
    readonly username: string | null;
    readonly " $fragmentRefs": FragmentRefs<"UserHeader_user" | "UserListings_user" | "UserInfo_user" | "UserFeedback_user">;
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
      "kind": "FragmentSpread",
      "name": "UserHeader_user",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "UserListings_user",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "UserInfo_user",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "UserFeedback_user",
      "args": null
    }
  ]
};
(node as any).hash = '80be1c4dcdb06f89b45f38f750ab2250';
export default node;
