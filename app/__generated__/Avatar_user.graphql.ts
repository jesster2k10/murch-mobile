/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Avatar_user = {
    readonly avatar: string | null;
    readonly " $refType": "Avatar_user";
};
export type Avatar_user$data = Avatar_user;
export type Avatar_user$key = {
    readonly " $data"?: Avatar_user$data;
    readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Avatar_user",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "avatar",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = 'f84b47658239aa103acb13653b8ac0fb';
export default node;
