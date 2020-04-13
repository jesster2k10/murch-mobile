/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type NotificationTargetTypeEnum = "CHAT" | "CHAT_MESSAGE" | "COMMENT" | "FOLLOW" | "LIKE" | "LISTING" | "OFFER" | "SHOP" | "USER" | "%future added value";
export type NotificationTypeEnum = "CHAT_MESSAGE" | "COMMENT" | "FOLLOW" | "LIKE" | "MENTION" | "NOTICE" | "ORDER" | "%future added value";
export type NotificationListItem_notification = {
    readonly id: string;
    readonly notificationType: NotificationTypeEnum;
    readonly targetType: NotificationTargetTypeEnum;
    readonly secondaryTargetType: NotificationTargetTypeEnum | null;
    readonly " $fragmentRefs": FragmentRefs<"ChatMessageNotification_notification" | "LikeNotification_notification" | "FollowNotification_notification" | "CommentNotification_notification">;
    readonly " $refType": "NotificationListItem_notification";
};
export type NotificationListItem_notification$data = NotificationListItem_notification;
export type NotificationListItem_notification$key = {
    readonly " $data"?: NotificationListItem_notification$data;
    readonly " $fragmentRefs": FragmentRefs<"NotificationListItem_notification">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "NotificationListItem_notification",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "notificationType",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "targetType",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "secondaryTargetType",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "FragmentSpread",
      "name": "ChatMessageNotification_notification",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "LikeNotification_notification",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "FollowNotification_notification",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "CommentNotification_notification",
      "args": null
    }
  ]
};
(node as any).hash = '693745fe990d22528ab576164d7c2792';
export default node;
