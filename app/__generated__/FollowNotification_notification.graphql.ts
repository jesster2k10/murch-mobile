/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type FollowNotification_notification = {
    readonly id: string;
    readonly " $refType": "FollowNotification_notification";
};
export type FollowNotification_notification$data = FollowNotification_notification;
export type FollowNotification_notification$key = {
    readonly " $data"?: FollowNotification_notification$data;
    readonly " $fragmentRefs": FragmentRefs<"FollowNotification_notification">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "FollowNotification_notification",
  "type": "Notification",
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
(node as any).hash = 'efb8649049c6548f191c5d1307ab662f';
export default node;
