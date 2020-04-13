/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type LikeNotification_notification = {
    readonly id: string;
    readonly actor: {
        readonly username: string | null;
    } | null;
    readonly secondaryTarget: {
        readonly id?: string;
        readonly title?: string;
        readonly thumbs?: ReadonlyArray<{
            readonly url: string;
        }>;
    } | null;
    readonly " $refType": "LikeNotification_notification";
};
export type LikeNotification_notification$data = LikeNotification_notification;
export type LikeNotification_notification$key = {
    readonly " $data"?: LikeNotification_notification$data;
    readonly " $fragmentRefs": FragmentRefs<"LikeNotification_notification">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "LikeNotification_notification",
  "type": "Notification",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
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
          "type": "Listing",
          "selections": [
            (v0/*: any*/),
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
                {
                  "kind": "ScalarField",
                  "alias": null,
                  "name": "url",
                  "args": null,
                  "storageKey": null
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'ce0ec8d157b3eac161231294413b7129';
export default node;
