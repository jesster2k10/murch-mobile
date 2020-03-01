/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type LineItem_lineItem = {
    readonly id: string;
    readonly linePrice: number;
    readonly quantity: number;
    readonly variant: {
        readonly title: string;
        readonly inventory: number | null;
        readonly formattedOptions: string | null;
        readonly price: number;
        readonly listing: {
            readonly id: string;
            readonly media: ReadonlyArray<{
                readonly url: string;
            }>;
            readonly thumbnails: ReadonlyArray<{
                readonly url: string;
            }>;
        };
    };
    readonly " $refType": "LineItem_lineItem";
};
export type LineItem_lineItem$data = LineItem_lineItem;
export type LineItem_lineItem$key = {
    readonly " $data"?: LineItem_lineItem$data;
    readonly " $fragmentRefs": FragmentRefs<"LineItem_lineItem">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = [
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
  "name": "LineItem_lineItem",
  "type": "LineItem",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "linePrice",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "quantity",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "variant",
      "storageKey": null,
      "args": null,
      "concreteType": "ListingVariant",
      "plural": false,
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "title",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "inventory",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "formattedOptions",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "price",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "listing",
          "storageKey": null,
          "args": null,
          "concreteType": "Listing",
          "plural": false,
          "selections": [
            (v0/*: any*/),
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
              "selections": (v1/*: any*/)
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
              "selections": (v1/*: any*/)
            }
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = '16897f2e10c37c5cf654cff1796538fc';
export default node;
