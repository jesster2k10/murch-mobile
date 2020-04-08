/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type UserFeedback_user = {
    readonly id: string;
    readonly " $refType": "UserFeedback_user";
};
export type UserFeedback_user$data = UserFeedback_user;
export type UserFeedback_user$key = {
    readonly " $data"?: UserFeedback_user$data;
    readonly " $fragmentRefs": FragmentRefs<"UserFeedback_user">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "UserFeedback_user",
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
(node as any).hash = 'c5cd315c649807f840959bf53780ccdf';
export default node;
