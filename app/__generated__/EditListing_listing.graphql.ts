/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AttachmentContent = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type Currency = "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingState = "ACCEPTED" | "PENDING" | "REJECTED" | "WITHDRAWN" | "%future added value";
export type EditListing_listing = {
    readonly id: string;
    readonly title: string;
    readonly description: string;
    readonly acceptsOffers: boolean | null;
    readonly minimumOffer: number | null;
    readonly price: {
        readonly formatted: string;
        readonly cents: number;
    } | null;
    readonly inventory: number;
    readonly compareAtPrice: {
        readonly formatted: string;
        readonly cents: number;
    } | null;
    readonly options: ReadonlyArray<{
        readonly id: string;
        readonly name: string;
        readonly position: number;
        readonly slug: string;
    }> | null;
    readonly hasVariants: boolean;
    readonly variants: ReadonlyArray<{
        readonly id: string;
        readonly title: string;
        readonly formattedOptions: string | null;
        readonly price: {
            readonly formatted: string;
            readonly cents: number;
        };
        readonly compareAtPrice: {
            readonly formatted: string;
            readonly cents: number;
        } | null;
        readonly inventory: number | null;
        readonly grams: number | null;
        readonly option1: string | null;
        readonly option2: string | null;
        readonly option3: string | null;
        readonly " $fragmentRefs": FragmentRefs<"ListingRow_variant">;
    }>;
    readonly acceptDate: unknown | null;
    readonly withdrawDate: unknown | null;
    readonly state: ListingState | null;
    readonly rejectDate: unknown | null;
    readonly rejectReason: string | null;
    readonly currency: Currency;
    readonly media: ReadonlyArray<{
        readonly type: AttachmentContent;
        readonly position: number;
        readonly url: string;
    }>;
    readonly " $refType": "EditListing_listing";
};
export type EditListing_listing$data = EditListing_listing;
export type EditListing_listing$key = {
    readonly " $data"?: EditListing_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"EditListing_listing">;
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
v2 = [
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
    "name": "cents",
    "args": null,
    "storageKey": null
  }
],
v3 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "price",
  "storageKey": null,
  "args": null,
  "concreteType": "Money",
  "plural": false,
  "selections": (v2/*: any*/)
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "inventory",
  "args": null,
  "storageKey": null
},
v5 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "compareAtPrice",
  "storageKey": null,
  "args": null,
  "concreteType": "Money",
  "plural": false,
  "selections": (v2/*: any*/)
},
v6 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "position",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "EditListing_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    (v1/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "description",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "acceptsOffers",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "minimumOffer",
      "args": null,
      "storageKey": null
    },
    (v3/*: any*/),
    (v4/*: any*/),
    (v5/*: any*/),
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
        (v6/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "slug",
          "args": null,
          "storageKey": null
        }
      ]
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
      "name": "variants",
      "storageKey": null,
      "args": null,
      "concreteType": "ListingVariant",
      "plural": true,
      "selections": [
        (v0/*: any*/),
        (v1/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "formattedOptions",
          "args": null,
          "storageKey": null
        },
        (v3/*: any*/),
        (v5/*: any*/),
        (v4/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "grams",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "option1",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "option2",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "option3",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "FragmentSpread",
          "name": "ListingRow_variant",
          "args": null
        }
      ]
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "acceptDate",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "withdrawDate",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "state",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "rejectDate",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "rejectReason",
      "args": null,
      "storageKey": null
    },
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
      "name": "media",
      "storageKey": "media(variant:\"medium\")",
      "args": [
        {
          "kind": "Literal",
          "name": "variant",
          "value": "medium"
        }
      ],
      "concreteType": "Attachment",
      "plural": true,
      "selections": [
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "type",
          "args": null,
          "storageKey": null
        },
        (v6/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "url",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
})();
(node as any).hash = '67325057af8acba6f2c991882f3fda6c';
export default node;
