/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingRow_lineItem = {
    readonly id: string;
    readonly quantity: number;
    readonly variant: {
        readonly id: string;
        readonly title: string;
        readonly price: number;
        readonly compareAtPrice: number | null;
        readonly listing: {
            readonly id: string;
            readonly thumbnails: ReadonlyArray<{
                readonly url: string;
            }>;
            readonly currency: Currency;
            readonly inventory: number;
            readonly soldOut: boolean;
        };
    };
    readonly " $refType": "ListingRow_lineItem";
};
export type ListingRow_lineItem$data = ListingRow_lineItem;
export type ListingRow_lineItem$key = {
    readonly " $data"?: ListingRow_lineItem$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingRow_lineItem">;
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
  "name": "ListingRow_lineItem",
  "type": "LineItem",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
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
        (v0/*: any*/),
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
          "name": "price",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "compareAtPrice",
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
              "selections": [
                {
                  "kind": "ScalarField",
                  "alias": null,
                  "name": "url",
                  "args": null,
                  "storageKey": null
                }
              ]
            },
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "currency",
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
              "name": "soldOut",
              "args": null,
              "storageKey": null
            }
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = '6ca7353ecf6649bacc300a5e1d9821d1';
export default node;
