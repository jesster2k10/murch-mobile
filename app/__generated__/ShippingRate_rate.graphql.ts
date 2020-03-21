/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ShippingRate_rate = {
    readonly id: string;
    readonly name: string;
    readonly amount: number;
    readonly currency: Currency;
    readonly maximumDays: number | null;
    readonly minimumDays: number | null;
    readonly tracking: boolean | null;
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
      "name": "name",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "amount",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "maximumDays",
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
      "name": "tracking",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '362c7491a217ecce65cc6b6599c17594';
export default node;
