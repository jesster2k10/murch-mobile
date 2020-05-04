/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingRow_lineItem = {
    readonly id: string;
    readonly quantity: number;
    readonly variant: {
        readonly id: string;
        readonly title: string;
        readonly formattedOptions: string | null;
        readonly price: {
            readonly formatted: string;
            readonly cents: number;
        };
        readonly compareAtPrice: {
            readonly formatted: string;
            readonly cents: number;
            readonly free: boolean;
        } | null;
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
},
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "formatted",
  "args": null,
  "storageKey": null
},
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "cents",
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
          "name": "formattedOptions",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "price",
          "storageKey": null,
          "args": null,
          "concreteType": "Money",
          "plural": false,
          "selections": [
            (v1/*: any*/),
            (v2/*: any*/)
          ]
        },
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "compareAtPrice",
          "storageKey": null,
          "args": null,
          "concreteType": "Money",
          "plural": false,
          "selections": [
            (v1/*: any*/),
            (v2/*: any*/),
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "free",
              "args": null,
              "storageKey": null
            }
          ]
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
(node as any).hash = '4355bc263510c13d1651ae2ecc0a4dde';
export default node;
