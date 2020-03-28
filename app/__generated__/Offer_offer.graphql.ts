/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Offer_offer = {
    readonly id: string;
    readonly " $refType": "Offer_offer";
};
export type Offer_offer$data = Offer_offer;
export type Offer_offer$key = {
    readonly " $data"?: Offer_offer$data;
    readonly " $fragmentRefs": FragmentRefs<"Offer_offer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Offer_offer",
  "type": "Offer",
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
(node as any).hash = 'e01e59abf1f7c56a719170f354d0d1c8';
export default node;
