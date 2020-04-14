/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Accessory_listing = {
    readonly id: string;
    readonly soldOut: boolean;
    readonly acceptsOffers: boolean | null;
    readonly " $refType": "Accessory_listing";
};
export type Accessory_listing$data = Accessory_listing;
export type Accessory_listing$key = {
    readonly " $data"?: Accessory_listing$data;
    readonly " $fragmentRefs": FragmentRefs<"Accessory_listing">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Accessory_listing",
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
      "kind": "ScalarField",
      "alias": null,
      "name": "soldOut",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "acceptsOffers",
      "args": null,
      "storageKey": null
    }
  ]
};
(node as any).hash = '2c611ca48974e61e651015a43fcdfe45';
export default node;
