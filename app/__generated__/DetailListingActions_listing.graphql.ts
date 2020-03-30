/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AttachmentContentTypeEnum = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type DetailListingActions_listing = {
    readonly id: string;
    readonly bookmarked: boolean;
    readonly liked: boolean;
    readonly media: ReadonlyArray<{
        readonly url: string;
        readonly type: AttachmentContentTypeEnum;
        readonly position: number;
    }>;
    readonly user: {
        readonly id: string;
    };
    readonly " $refType": "DetailListingActions_listing";
};
export type DetailListingActions_listing$data = DetailListingActions_listing;
export type DetailListingActions_listing$key = {
    readonly " $data"?: DetailListingActions_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"DetailListingActions_listing">;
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
  "name": "DetailListingActions_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "bookmarked",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "liked",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "media",
      "storageKey": "media(variant:\"large\")",
      "args": [
        {
          "kind": "Literal",
          "name": "variant",
          "value": "large"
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
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "type",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "position",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "user",
      "storageKey": null,
      "args": null,
      "concreteType": "User",
      "plural": false,
      "selections": [
        (v0/*: any*/)
      ]
    }
  ]
};
})();
(node as any).hash = 'f425deccdeb38f9e861df0b5f4e718c2';
export default node;
