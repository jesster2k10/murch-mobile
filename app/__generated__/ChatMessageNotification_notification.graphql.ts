/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ChatMessageNotification_notification = {
    readonly secondaryTarget: {
        readonly id?: string;
        readonly content?: string;
    } | null;
    readonly actor: {
        readonly username: string | null;
    } | null;
    readonly " $fragmentRefs": FragmentRefs<"NotificationRow_notification">;
    readonly " $refType": "ChatMessageNotification_notification";
};
export type ChatMessageNotification_notification$data = ChatMessageNotification_notification;
export type ChatMessageNotification_notification$key = {
    readonly " $data"?: ChatMessageNotification_notification$data;
    readonly " $fragmentRefs": FragmentRefs<"ChatMessageNotification_notification">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "ChatMessageNotification_notification",
  "type": "Notification",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "secondaryTarget",
      "storageKey": null,
      "args": null,
      "concreteType": null,
      "plural": false,
      "selections": [
        {
          "kind": "InlineFragment",
          "type": "ChatMessage",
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
              "name": "content",
              "args": null,
              "storageKey": null
            }
          ]
        }
      ]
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
          "kind": "ScalarField",
          "alias": null,
          "name": "username",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "FragmentSpread",
      "name": "NotificationRow_notification",
      "args": null
    }
  ]
};
(node as any).hash = '2dd9789e485a35306183af5641fbf319';
export default node;
