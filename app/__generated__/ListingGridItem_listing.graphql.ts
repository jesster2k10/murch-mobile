/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingGridItem_listing = {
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
(node as any).hash = '2431cd897ca79e4652020571e08797b7';
export default node;
