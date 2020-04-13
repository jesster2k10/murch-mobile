/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type NotificationRow_notification = {
    readonly id: string;
    readonly actor: {
        readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    } | null;
    readonly createdAt: unknown | null;
    readonly " $refType": "NotificationRow_notification";
};
export type NotificationRow_notification$data = NotificationRow_notification;
export type NotificationRow_notification$key = {
    readonly " $data"?: NotificationRow_notification$data;
    readonly " $fragmentRefs": FragmentRefs<"NotificationRow_notification">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "NotificationRow_notification",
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
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "actor",
      "storageKey": null,
      "args": null,
      "concreteType": "User",
      "plural": false,
      "selections": [
        {
          "kind": "FragmentSpread",
          "name": "Avatar_user",
          "args": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "createdAt",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '918f4e5a67ed4839e3378e954a826106';
export default node;
