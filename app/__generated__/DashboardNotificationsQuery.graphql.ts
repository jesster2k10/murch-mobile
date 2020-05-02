/* tslint:disable */
/* eslint-disable */
/* @relayHash c9210977276a605c39acf4c18d7f80e7 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type DashboardNotificationsQueryVariables = {};
export type DashboardNotificationsQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"DashboardNotifications_viewer">;
    } | null;
};
export type DashboardNotificationsQuery = {
    readonly response: DashboardNotificationsQueryResponse;
    readonly variables: DashboardNotificationsQueryVariables;
};



/*
query DashboardNotificationsQuery {
  viewer {
    ...DashboardNotifications_viewer
    id
  }
}

fragment Avatar_user on User {
  avatar {
    url
    dominantColor
  }
}

fragment ChatMessageNotification_notification on Notification {
  secondaryTarget {
    __typename
    ... on ChatMessage {
      id
      content
    }
    ... on Node {
      id
    }
  }
  actor {
    username
    id
  }
  ...NotificationRow_notification
}

fragment CommentNotification_notification on Notification {
  id
}

fragment DashboardNotifications_viewer on User {
  notifications(first: 5) {
    nodes {
      id
      ...NotificationListItem_notification
    }
  }
}

fragment FollowNotification_notification on Notification {
  id
}

fragment LikeNotification_notification on Notification {
  id
  actor {
    username
    id
  }
  secondaryTarget {
    __typename
    ... on Listing {
      id
      title
      thumbs: media(variant: thumb) {
        url
      }
    }
    ... on Node {
      id
    }
  }
}

fragment NotificationListItem_notification on Notification {
  id
  notificationType
  targetType
  secondaryTargetType
  ...ChatMessageNotification_notification
  ...LikeNotification_notification
  ...FollowNotification_notification
  ...CommentNotification_notification
}

fragment NotificationRow_notification on Notification {
  id
  actor {
    ...Avatar_user
    id
  }
  createdAt
}
*/

const node: ConcreteRequest = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "url",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "DashboardNotificationsQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "DashboardNotifications_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "DashboardNotificationsQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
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
                  (v0/*: any*/),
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
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "secondaryTarget",
                    "storageKey": null,
                    "args": null,
                    "concreteType": null,
                    "plural": false,
                    "selections": [
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "__typename",
                        "args": null,
                        "storageKey": null
                      },
                      (v0/*: any*/),
                      {
                        "kind": "InlineFragment",
                        "type": "ChatMessage",
                        "selections": [
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "content",
                            "args": null,
                            "storageKey": null
                          }
                        ]
                      },
                      {
                        "kind": "InlineFragment",
                        "type": "Listing",
                        "selections": [
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "title",
                            "args": null,
                            "storageKey": null
                          },
                          {
                            "kind": "LinkedField",
                            "alias": "thumbs",
                            "name": "media",
                            "storageKey": "media(variant:\"thumb\")",
                            "args": [
                              {
                                "kind": "Literal",
                                "name": "variant",
                                "value": "thumb"
                              }
                            ],
                            "concreteType": "Attachment",
                            "plural": true,
                            "selections": [
                              (v1/*: any*/)
                            ]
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
                      },
                      (v0/*: any*/),
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "avatar",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "Attachment",
                        "plural": false,
                        "selections": [
                          (v1/*: any*/),
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "dominantColor",
                            "args": null,
                            "storageKey": null
                          }
                        ]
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
              }
            ]
          },
          (v0/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "DashboardNotificationsQuery",
    "id": null,
    "text": "query DashboardNotificationsQuery {\n  viewer {\n    ...DashboardNotifications_viewer\n    id\n  }\n}\n\nfragment Avatar_user on User {\n  avatar {\n    url\n    dominantColor\n  }\n}\n\nfragment ChatMessageNotification_notification on Notification {\n  secondaryTarget {\n    __typename\n    ... on ChatMessage {\n      id\n      content\n    }\n    ... on Node {\n      id\n    }\n  }\n  actor {\n    username\n    id\n  }\n  ...NotificationRow_notification\n}\n\nfragment CommentNotification_notification on Notification {\n  id\n}\n\nfragment DashboardNotifications_viewer on User {\n  notifications(first: 5) {\n    nodes {\n      id\n      ...NotificationListItem_notification\n    }\n  }\n}\n\nfragment FollowNotification_notification on Notification {\n  id\n}\n\nfragment LikeNotification_notification on Notification {\n  id\n  actor {\n    username\n    id\n  }\n  secondaryTarget {\n    __typename\n    ... on Listing {\n      id\n      title\n      thumbs: media(variant: thumb) {\n        url\n      }\n    }\n    ... on Node {\n      id\n    }\n  }\n}\n\nfragment NotificationListItem_notification on Notification {\n  id\n  notificationType\n  targetType\n  secondaryTargetType\n  ...ChatMessageNotification_notification\n  ...LikeNotification_notification\n  ...FollowNotification_notification\n  ...CommentNotification_notification\n}\n\nfragment NotificationRow_notification on Notification {\n  id\n  actor {\n    ...Avatar_user\n    id\n  }\n  createdAt\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'f55fcbc71d72f31699f23500e627edf0';
export default node;
