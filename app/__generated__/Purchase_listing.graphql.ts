/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Currency = "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type Purchase_listing = {
    readonly id: string;
    readonly title: string;
    readonly price: number;
    readonly currency: Currency;
    readonly hasVariants: boolean;
    readonly defaultVariant: {
        readonly id: string;
        readonly title: string;
        readonly inventory: number | null;
        readonly price: number;
        readonly compareAtPrice: number | null;
        readonly option1: string | null;
        readonly option2: string | null;
        readonly option3: string | null;
    };
    readonly variants: ReadonlyArray<{
        readonly id: string;
        readonly title: string;
        readonly inventory: number | null;
        readonly price: number;
        readonly compareAtPrice: number | null;
        readonly option1: string | null;
        readonly option2: string | null;
        readonly option3: string | null;
        readonly " $fragmentRefs": FragmentRefs<"ListingRow_variant">;
    }>;
    readonly options: ReadonlyArray<{
        readonly id: string;
        readonly name: string;
        readonly values: ReadonlyArray<string>;
        readonly position: number;
    }> | null;
    readonly " $fragmentRefs": FragmentRefs<"ListingRow_listing">;
    readonly " $refType": "Purchase_listing";
};
export type Purchase_listing$data = Purchase_listing;
export type Purchase_listing$key = {
    readonly " $data"?: Purchase_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"Purchase_listing">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "title",
  "args": null,
  "storageKey": null
},
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "price",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "inventory",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "compareAtPrice",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option1",
  "args": null,
  "storageKey": null
},
v6 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option2",
  "args": null,
  "storageKey": null
},
v7 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "option3",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "Purchase_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    (v1/*: any*/),
    (v2/*: any*/),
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
      "name": "hasVariants",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "defaultVariant",
      "storageKey": null,
      "args": null,
      "concreteType": "ListingVariant",
      "plural": false,
      "selections": [
        (v0/*: any*/),
        (v1/*: any*/),
        (v3/*: any*/),
        (v2/*: any*/),
        (v4/*: any*/),
        (v5/*: any*/),
        (v6/*: any*/),
        (v7/*: any*/)
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "variants",
      "storageKey": null,
      "args": null,
      "concreteType": "ListingVariant",
      "plural": true,
      "selections": [
        (v0/*: any*/),
        (v1/*: any*/),
        (v3/*: any*/),
        (v2/*: any*/),
        (v4/*: any*/),
        (v5/*: any*/),
        (v6/*: any*/),
        (v7/*: any*/),
        {
          "kind": "FragmentSpread",
          "name": "ListingRow_variant",
          "args": null
        }
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "options",
      "storageKey": null,
      "args": null,
      "concreteType": "ListingOption",
      "plural": true,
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
          "name": "values",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "position",
          "args": null,
          "storageKey": null
        }
      ]
    },
    {
      "kind": "FragmentSpread",
      "name": "ListingRow_listing",
      "args": null
    }
  ]
};
})();
(node as any).hash = 'afaaaccedbc0f4a0371653841060b0f1';
export default node;
