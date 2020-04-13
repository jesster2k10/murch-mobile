/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CommentNotification_notification = {
    readonly id: string;
    readonly " $refType": "CommentNotification_notification";
};
export type CommentNotification_notification$data = CommentNotification_notification;
export type CommentNotification_notification$key = {
    readonly " $data"?: CommentNotification_notification$data;
    readonly " $fragmentRefs": FragmentRefs<"CommentNotification_notification">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "CommentNotification_notification",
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
(node as any).hash = 'e11a0aa724a8df08c12c7633669f4328';
export default node;
