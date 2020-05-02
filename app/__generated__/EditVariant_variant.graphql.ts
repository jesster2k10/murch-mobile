/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type EditVariant_variant = {
    readonly id: string;
    readonly variantId: string;
    readonly title: string;
    readonly price: {
        readonly cents: number;
        readonly formatted: string;
    };
    readonly compareAtPrice: {
        readonly cents: number;
        readonly formatted: string;
    } | null;
    readonly inventory: number | null;
    readonly grams: number | null;
    readonly option1: string | null;
    readonly option2: string | null;
    readonly option3: string | null;
    readonly currency: Currency;
    readonly listing: {
        readonly options: ReadonlyArray<{
            readonly name: string;
            readonly values: ReadonlyArray<string>;
        }> | null;
    };
    readonly " $refType": "EditVariant_variant";
};
export type EditVariant_variant$data = EditVariant_variant;
export type EditVariant_variant$key = {
    readonly " $data"?: EditVariant_variant$data;
    readonly " $fragmentRefs": FragmentRefs<"EditVariant_variant">;
};



const node: ReaderFragment = (function(){
var v0 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "cents",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "formatted",
    "args": null,
    "storageKey": null
  }
];
return {
  "kind": "Fragment",
  "name": "EditVariant_variant",
  "type": "ListingVariant",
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
      "kind": "ScalarField",
      "alias": "variantId",
      "name": "id",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "title",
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
      "selections": (v0/*: any*/)
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "compareAtPrice",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v0/*: any*/)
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
      "name": "grams",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "option1",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "option2",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "option3",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "currency",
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
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "options",
          "storageKey": null,
          "args": null,
          "concreteType": "ListingOption",
          "plural": true,
          "selections": [
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "name",
              "args": null,
              "storageKey": null
            },
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "values",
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
(node as any).hash = 'a8f9b3b8e427ab6be66cf7821ee083e6';
export default node;
