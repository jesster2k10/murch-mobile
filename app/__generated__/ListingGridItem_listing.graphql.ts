/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingGridItem_listing = {
    readonly id: string;
    readonly media: ReadonlyArray<{
        readonly url: string;
    }>;
    readonly thumbnails: ReadonlyArray<{
        readonly url: string;
    }>;
    readonly " $refType": "ListingGridItem_listing";
};
export type ListingGridItem_listing$data = ListingGridItem_listing;
export type ListingGridItem_listing$key = {
    readonly " $data"?: ListingGridItem_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingGridItem_listing">;
};



const node: ReaderFragment = (function(){
var v0 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Fragment",
  "name": "ListingGridItem_listing",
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
      "selections": (v0/*: any*/)
    },
    {
      "kind": "LinkedField",
      "alias": "thumbnails",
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
    }
  ]
};
})();
(node as any).hash = '77f34c17587474e6ce060afb1769cd3f';
export default node;
