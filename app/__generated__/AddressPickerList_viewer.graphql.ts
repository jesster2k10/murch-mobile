/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AddressPickerList_viewer = {
    readonly addresses: {
        readonly edges: ReadonlyArray<{
            readonly node: {
                readonly id: string;
                readonly " $fragmentRefs": FragmentRefs<"AddressRow_address">;
            } | null;
        } | null> | null;
    } | null;
    readonly " $refType": "AddressPickerList_viewer";
};
export type AddressPickerList_viewer$data = AddressPickerList_viewer;
export type AddressPickerList_viewer$key = {
    readonly " $data"?: AddressPickerList_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"AddressPickerList_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "AddressPickerList_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "addresses",
      "storageKey": "addresses(first:10000)",
      "args": [
        {
          "kind": "Literal",
          "name": "first",
          "value": 10000
        }
      ],
      "concreteType": "AddressConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "edges",
          "storageKey": null,
          "args": null,
          "concreteType": "AddressEdge",
          "plural": true,
          "selections": [
            {
              "kind": "LinkedField",
              "alias": null,
              "name": "node",
              "storageKey": null,
              "args": null,
              "concreteType": "Address",
              "plural": false,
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
    }
  ]
};
(node as any).hash = '53d6ef411898389e78aaa2b64aefe19c';
export default node;
