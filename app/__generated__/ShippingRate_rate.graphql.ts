/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ShippingRate_rate = {
    readonly id: string;
    readonly primaryCost: {
        readonly cents: number;
        readonly formatted: string;
    };
    readonly secondaryCost: {
        readonly cents: number;
        readonly formatted: string;
    } | null;
    readonly minimumDays: number | null;
    readonly maximumDays: number | null;
    readonly tracking: boolean | null;
    readonly currency: Currency;
    readonly destinationCountry: {
        readonly name: string;
    } | null;
    readonly " $refType": "ShippingRate_rate";
};
export type ShippingRate_rate$data = ShippingRate_rate;
export type ShippingRate_rate$key = {
    readonly " $data"?: ShippingRate_rate$data;
    readonly " $fragmentRefs": FragmentRefs<"ShippingRate_rate">;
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
  "name": "ShippingRate_rate",
  "type": "ShippingRate",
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
      "name": "primaryCost",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v0/*: any*/)
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "secondaryCost",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v0/*: any*/)
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "minimumDays",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "maximumDays",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "tracking",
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
      "name": "destinationCountry",
      "storageKey": null,
      "args": null,
      "concreteType": "Country",
      "plural": false,
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "name",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'bb4da5e7ca0743da20dfba89e63ab93f';
export default node;
