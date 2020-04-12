/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Checkout_viewer = {
    readonly " $fragmentRefs": FragmentRefs<"CheckoutAddress_viewer">;
    readonly " $refType": "Checkout_viewer";
};
export type Checkout_viewer$data = Checkout_viewer;
export type Checkout_viewer$key = {
    readonly " $data"?: Checkout_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"Checkout_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Checkout_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "FragmentSpread",
      "name": "CheckoutAddress_viewer",
      "args": null
    }
  ]
};
(node as any).hash = '28ea1e15ef578ad181164cb1ad503025';
export default node;
