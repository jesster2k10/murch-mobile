/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AttachmentContentTypeEnum = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type ListingItem_listing = {
    readonly id: string;
    readonly media: ReadonlyArray<{
        readonly url: string;
        readonly type: AttachmentContentTypeEnum;
        readonly position: number;
    }>;
    readonly " $fragmentRefs": FragmentRefs<"ListingItemTopBar_listing" | "ListingItemLikes_listing" | "ListingItemMedia_listing" | "ListingItemActions_listing" | "ListingItemDescription_listing">;
    readonly " $refType": "ListingItem_listing";
};
export type ListingItem_listing$data = ListingItem_listing;
export type ListingItem_listing$key = {
    readonly " $data"?: ListingItem_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingItem_listing">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "ListingItem_listing",
  "type": "Listing",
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
      "kind": "FragmentSpread",
      "name": "ListingItemTopBar_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingItemLikes_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingItemMedia_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingItemActions_listing",
      "args": null
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingItemDescription_listing",
      "args": null
    }
  ]
};
(node as any).hash = 'bf260a33e4761a1d8c8c07cf9c80d619';
export default node;
