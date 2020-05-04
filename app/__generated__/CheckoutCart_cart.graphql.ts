/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type CheckoutCart_cart = {
    readonly id: string;
    readonly lineItems: ReadonlyArray<{
        readonly id: string;
        readonly " $fragmentRefs": FragmentRefs<"ListingRow_lineItem">;
    }> | null;
    readonly shop: {
        readonly name: string | null;
        readonly username: string;
    };
    readonly totalPrice: {
        readonly cents: number;
        readonly formatted: string;
    };
    readonly totalItems: number;
    readonly shippingCost: {
        readonly cents: number;
        readonly formatted: string;
    };
    readonly subtotal: {
        readonly cents: number;
        readonly formatted: string;
    };
    readonly currency: Currency;
    readonly " $refType": "CheckoutCart_cart";
};
export type CheckoutCart_cart$data = CheckoutCart_cart;
export type CheckoutCart_cart$key = {
    readonly " $data"?: CheckoutCart_cart$data;
    readonly " $fragmentRefs": FragmentRefs<"CheckoutCart_cart">;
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
  "name": "CheckoutCart_cart",
  "type": "Cart",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "lineItems",
      "storageKey": null,
      "args": null,
      "concreteType": "LineItem",
      "plural": true,
      "selections": [
        (v0/*: any*/),
        {
          "kind": "FragmentSpread",
          "name": "ListingRow_lineItem",
          "args": null
        }
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "shop",
      "storageKey": null,
      "args": null,
      "concreteType": "Shop",
      "plural": false,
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
          "name": "username",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "totalPrice",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v1/*: any*/)
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "totalItems",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "shippingCost",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v1/*: any*/)
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "subtotal",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": (v1/*: any*/)
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "currency",
      "args": null,
      "storageKey": null
    }
  ]
};
})();
(node as any).hash = '80249ccf0a9ec0d1803a9e54a7c05442';
export default node;
