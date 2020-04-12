/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Checkout_cart = {
    readonly " $fragmentRefs": FragmentRefs<"CheckoutCart_cart">;
    readonly " $refType": "Checkout_cart";
};
export type Checkout_cart$data = Checkout_cart;
export type Checkout_cart$key = {
    readonly " $data"?: Checkout_cart$data;
    readonly " $fragmentRefs": FragmentRefs<"Checkout_cart">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Checkout_cart",
  "type": "Cart",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "FragmentSpread",
      "name": "CheckoutCart_cart",
      "args": null
    }
  ]
};
(node as any).hash = 'c7dd490f66c1e9f26c6f24584c3e447c';
export default node;
