/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DashboardNotifications_viewer = {
    readonly notifications: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly " $fragmentRefs": FragmentRefs<"NotificationListItem_notification">;
        } | null> | null;
    } | null;
    readonly " $refType": "DashboardNotifications_viewer";
};
export type DashboardNotifications_viewer$data = DashboardNotifications_viewer;
export type DashboardNotifications_viewer$key = {
    readonly " $data"?: DashboardNotifications_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"DashboardNotifications_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "DashboardNotifications_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "notifications",
      "storageKey": "notifications(first:5)",
      "args": [
        {
          "kind": "Literal",
          "name": "first",
          "value": 5
        }
      ],
      "concreteType": "NotificationConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "nodes",
          "storageKey": null,
          "args": null,
          "concreteType": "Notification",
          "plural": true,
          "selections": [
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "id",
              "args": null,
              "storageKey": null
            },
            {
              "kind": "FragmentSpread",
              "name": "NotificationListItem_notification",
              "args": null
            }
          ]
        }
      ]
    }
  ]
};
(node as any).hash = '1f05a6a53085bf6441181348e02a2afa';
export default node;
