/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserListItem_user = {
    readonly id: string;
    readonly username: string | null;
    readonly name: string | null;
    readonly follows: boolean | null;
    readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    readonly " $refType": "UserListItem_user";
};
export type UserListItem_user$data = UserListItem_user;
export type UserListItem_user$key = {
    readonly " $data"?: UserListItem_user$data;
    readonly " $fragmentRefs": FragmentRefs<"UserListItem_user">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "UserListItem_user",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "name",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "follows",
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
(node as any).hash = 'b7c5b32779c5bab082d84e3ba35b9179';
export default node;
