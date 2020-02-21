/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AttachmentContentTypeEnum = "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type Currency = "%future added value" | "AUD" | "CAD" | "EUR" | "GBP" | "NZD" | "USD" | "%future added value";
export type ListingItem_listing = {
    readonly id: string;
    readonly title: string;
    readonly description: string;
    readonly liked: boolean;
    readonly soldOut: boolean;
    readonly price: number;
    readonly compareAtPrice: number | null;
    readonly priceVaries: boolean;
    readonly currency: Currency;
    readonly bookmarked: boolean;
    readonly thumbs: ReadonlyArray<{
        readonly url: string;
        readonly type: AttachmentContentTypeEnum;
        readonly position: number;
    }>;
    readonly media: ReadonlyArray<{
        readonly url: string;
        readonly type: AttachmentContentTypeEnum;
        readonly position: number;
    }>;
    readonly user: {
        readonly id: string;
        readonly username: string | null;
    };
    readonly likesCount: number | null;
    readonly likes: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly username: string | null;
            readonly avatar: string | null;
        } | null> | null;
    } | null;
    readonly comments: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly content: string;
            readonly user: {
                readonly id: string;
                readonly username: string | null;
            };
        } | null> | null;
    } | null;
    readonly " $refType": "ListingItem_listing";
};
export type ListingItem_listing$data = ListingItem_listing;
export type ListingItem_listing$key = {
    readonly " $data"?: ListingItem_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingItem_listing">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = [
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "url",
    "args": null,
    "storageKey": null
  },
  {
    "kind": "ScalarField",
    "alias": null,
    "name": "type",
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
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "username",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "LinkedField",
  "alias": null,
  "name": "user",
  "storageKey": null,
  "args": null,
  "concreteType": "User",
  "plural": false,
  "selections": [
    (v0/*: any*/),
    (v2/*: any*/)
  ]
};
return {
  "kind": "Fragment",
  "name": "ListingItem_listing",
  "type": "Listing",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "title",
      "args": null,
      "storageKey": null
    },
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
      "name": "liked",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "soldOut",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "price",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "compareAtPrice",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "priceVaries",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "bookmarked",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": "thumbs",
      "name": "media",
      "storageKey": "media(variant:\"small\")",
      "args": [
        {
          "kind": "Literal",
          "name": "variant",
          "value": "small"
        }
      ],
      "concreteType": "Attachment",
      "plural": true,
      "selections": (v1/*: any*/)
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "media",
      "storageKey": "media(variant:\"large\")",
      "args": [
        {
          "kind": "Literal",
          "name": "variant",
          "value": "large"
        }
      ],
      "concreteType": "Attachment",
      "plural": true,
      "selections": (v1/*: any*/)
    },
    (v3/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "likesCount",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "likes",
      "storageKey": "likes(first:2)",
      "args": [
        {
          "kind": "Literal",
          "name": "first",
          "value": 2
        }
      ],
      "concreteType": "UserConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "nodes",
          "storageKey": null,
          "args": null,
          "concreteType": "User",
          "plural": true,
          "selections": [
            (v0/*: any*/),
            (v2/*: any*/),
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "avatar",
              "args": null,
              "storageKey": null
            }
          ]
        }
      ]
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "comments",
      "storageKey": "comments(last:1)",
      "args": [
        {
          "kind": "Literal",
          "name": "last",
          "value": 1
        }
      ],
      "concreteType": "CommentConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "nodes",
          "storageKey": null,
          "args": null,
          "concreteType": "Comment",
          "plural": true,
          "selections": [
            (v0/*: any*/),
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "content",
              "args": null,
              "storageKey": null
            },
            (v3/*: any*/)
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = '1a24cc83ce589e714ecbb6d8e4a530dd';
export default node;
