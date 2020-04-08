/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserInfo_user = {
    readonly id: string;
    readonly " $refType": "UserInfo_user";
};
export type UserInfo_user$data = UserInfo_user;
export type UserInfo_user$key = {
    readonly " $data"?: UserInfo_user$data;
    readonly " $fragmentRefs": FragmentRefs<"UserInfo_user">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "UserInfo_user",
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
    }
  ]
};
(node as any).hash = '6b761d0271646a1859b77d257bf1f454';
export default node;
