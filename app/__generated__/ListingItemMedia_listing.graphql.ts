/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AttachmentContentTypeEnum = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type ListingItemMedia_listing = {
    readonly id: string;
    readonly thumbs: ReadonlyArray<{
        readonly url: string;
        readonly type: AttachmentContentTypeEnum;
        readonly position: number;
    }>;
    readonly media: ReadonlyArray<{
        readonly url: string;
        readonly type: AttachmentContentTypeEnum;
        readonly position: number;
    }>;
    readonly liked: boolean;
    readonly " $refType": "ListingItemMedia_listing";
};
export type ListingItemMedia_listing$data = ListingItemMedia_listing;
export type ListingItemMedia_listing$key = {
    readonly " $data"?: ListingItemMedia_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingItemMedia_listing">;
};



const node: ReaderFragment = (function(){
var v0 = [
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
];
return {
  "kind": "Fragment",
  "name": "ListingItemMedia_listing",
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
      "alias": "thumbs",
      "name": "media",
      "storageKey": "media(variant:\"small\")",
      "args": [
        {
          "kind": "Literal",
          "name": "variant",
          "value": "small"
        }
      ],
      "concreteType": "Attachment",
      "plural": true,
      "selections": (v0/*: any*/)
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
      "selections": (v0/*: any*/)
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "liked",
      "args": null,
      "storageKey": null
    }
  ]
};
})();
(node as any).hash = '4cbfdbed6baaafbebfca7e5a45174db7';
export default node;
