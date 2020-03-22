/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type CartListItem_cart = {
    readonly id: string;
    readonly currency: Currency;
    readonly totalPrice: number;
    readonly totalItems: number;
    readonly user: {
        readonly id: string;
        readonly avatar: string | null;
        readonly name: string | null;
        readonly username: string | null;
    };
    readonly lineItems: ReadonlyArray<{
        readonly " $fragmentRefs": FragmentRefs<"ListingRow_lineItem">;
    }> | null;
    readonly " $refType": "CartListItem_cart";
};
export type CartListItem_cart$data = CartListItem_cart;
export type CartListItem_cart$key = {
    readonly " $data"?: CartListItem_cart$data;
    readonly " $fragmentRefs": FragmentRefs<"CartListItem_cart">;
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
  "name": "CartListItem_cart",
  "type": "Cart",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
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
      "name": "totalPrice",
      "args": null,
      "storageKey": null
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
      "name": "user",
      "storageKey": null,
      "args": null,
      "concreteType": "User",
      "plural": false,
      "selections": [
        (v0/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "avatar",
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
          "name": "username",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "lineItems",
      "storageKey": null,
      "args": null,
      "concreteType": "LineItem",
      "plural": true,
      "selections": [
        {
          "kind": "FragmentSpread",
          "name": "ListingRow_lineItem",
          "args": null
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'e1e9e8e75ce0bd14b50502bf0b1c5111';
export default node;
