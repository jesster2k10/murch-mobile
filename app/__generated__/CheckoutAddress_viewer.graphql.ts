/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CheckoutAddress_viewer = {
    readonly addresses: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly " $fragmentRefs": FragmentRefs<"AddressRow_address">;
        } | null> | null;
    } | null;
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
      "kind": "LinkedField",
      "alias": null,
      "name": "addresses",
      "storageKey": "addresses(first:1000)",
      "args": [
        {
          "kind": "Literal",
          "name": "first",
          "value": 1000
        }
      ],
      "concreteType": "AddressConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "nodes",
          "storageKey": null,
          "args": null,
          "concreteType": "Address",
          "plural": true,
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
              "name": "AddressRow_address",
              "args": null
            }
          ]
        }
      ]
    }
  ]
};
(node as any).hash = 'bb970fd76e9f7c32de57726cff527597';
export default node;
