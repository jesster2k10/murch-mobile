/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Checkout_cart = {
    readonly id: string;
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
      "kind": "ScalarField",
      "alias": null,
      "name": "id",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "FragmentSpread",
      "name": "CheckoutCart_cart",
      "args": null
    }
  ]
};
(node as any).hash = 'f2dece6519551b72afe2a52c206638a1';
export default node;
