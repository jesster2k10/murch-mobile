/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AttachmentContentTypeEnum = "%future added value" | "%future added value" | "%future added value" | "IMAGE" | "UNKOWN" | "VIDEO" | "%future added value";
export type EditMedia_listing = {
    readonly id: string;
    readonly media: ReadonlyArray<{
        readonly url: string;
        readonly position: number;
        readonly type: AttachmentContentTypeEnum;
    }>;
    readonly " $refType": "EditMedia_listing";
};
export type EditMedia_listing$data = EditMedia_listing;
export type EditMedia_listing$key = {
    readonly " $data"?: EditMedia_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"EditMedia_listing">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "EditMedia_listing",
  "type": "Listing",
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
          "name": "url",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "position",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "type",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = 'e26612fa7a2adaefb6fa1a4f3bad6014';
export default node;
