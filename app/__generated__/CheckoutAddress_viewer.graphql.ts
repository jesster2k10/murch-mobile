/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CheckoutAddress_viewer = {
    readonly id: string;
    readonly " $refType": "CheckoutAddress_viewer";
};
export type CheckoutAddress_viewer$data = CheckoutAddress_viewer;
export type CheckoutAddress_viewer$key = {
    readonly " $data"?: CheckoutAddress_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"CheckoutAddress_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "CheckoutAddress_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "id",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '978903cbd0a526fe6dd6bc02591f5d99';
export default node;
