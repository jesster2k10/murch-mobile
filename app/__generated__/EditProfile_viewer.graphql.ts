/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type EditProfile_viewer = {
    readonly id: string;
    readonly username: string | null;
    readonly name: string | null;
    readonly firstName: string | null;
    readonly lastName: string | null;
    readonly dateOfBirth: unknown | null;
    readonly avatar: {
        readonly url: string;
    } | null;
    readonly bio: string | null;
    readonly shopAttributes: {
        readonly currency: Currency | null;
        readonly vacationEnabled: boolean | null;
        readonly vacationUntill: unknown | null;
        readonly vacationMessage: string | null;
        readonly announcement: string | null;
        readonly policyWelcome: string | null;
        readonly policyAdditional: string | null;
        readonly policyShipping: string | null;
        readonly policyRefunds: string | null;
    } | null;
    readonly " $refType": "EditProfile_viewer";
};
export type EditProfile_viewer$data = EditProfile_viewer;
export type EditProfile_viewer$key = {
    readonly " $data"?: EditProfile_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"EditProfile_viewer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "EditProfile_viewer",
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
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "username",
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
      "alias": "dateOfBirth",
      "name": "birthday",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "avatar",
      "storageKey": null,
      "args": null,
      "concreteType": "Attachment",
      "plural": false,
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "url",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "bio",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": "shopAttributes",
      "name": "shop",
      "storageKey": null,
      "args": null,
      "concreteType": "Shop",
      "plural": false,
      "selections": [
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
          "name": "vacationEnabled",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "vacationUntill",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "vacationMessage",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "announcement",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyWelcome",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyAdditional",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyShipping",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "policyRefunds",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = '4a59dd120553e11bd4538019c6eee741';
export default node;
