/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AddressRow_address = {
    readonly id: string;
    readonly line1: string;
    readonly line2: string | null;
    readonly firstName: string | null;
    readonly lastName: string | null;
    readonly company: string | null;
    readonly city: string | null;
    readonly postalCode: string | null;
    readonly country: {
        readonly code: string;
        readonly name: string;
    } | null;
    readonly state: string | null;
    readonly " $refType": "AddressRow_address";
};
export type AddressRow_address$data = AddressRow_address;
export type AddressRow_address$key = {
    readonly " $data"?: AddressRow_address$data;
    readonly " $fragmentRefs": FragmentRefs<"AddressRow_address">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "AddressRow_address",
  "type": "Address",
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
      "name": "line1",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "line2",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "firstName",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "lastName",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "company",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "city",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "postalCode",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "country",
      "storageKey": null,
      "args": null,
      "concreteType": "Country",
      "plural": false,
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "code",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "name",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "state",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '79ddb0ec7b7d0de48e287bd6100112c4';
export default node;
