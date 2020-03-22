/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ShippingRate_rate = {
    readonly id: string;
    readonly primaryCost: number;
    readonly secondaryCost: number;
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



const node: ReaderFragment = {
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
      "kind": "ScalarField",
      "alias": null,
      "name": "primaryCost",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "secondaryCost",
      "args": null,
      "storageKey": null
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
(node as any).hash = '5ade78d862538784246dd1f5b1f55692';
export default node;
