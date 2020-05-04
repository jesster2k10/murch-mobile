/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type CartListItem_cart = {
    readonly id: string;
    readonly currency: Currency;
    readonly totalPrice: {
        readonly cents: number;
        readonly formatted: string;
        readonly free: boolean;
    };
    readonly totalItems: number;
    readonly user: {
        readonly id: string;
        readonly name: string | null;
        readonly username: string | null;
        readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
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
      "kind": "LinkedField",
      "alias": null,
      "name": "totalPrice",
      "storageKey": null,
      "args": null,
      "concreteType": "Money",
      "plural": false,
      "selections": [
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
        },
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
        },
        {
          "kind": "FragmentSpread",
          "name": "Avatar_user",
          "args": null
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
(node as any).hash = 'b9907622d2d7bbe437a9fb79398f011e';
export default node;
