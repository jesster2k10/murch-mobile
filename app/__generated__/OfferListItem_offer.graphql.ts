/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type OfferListItem_offer = {
    readonly id: string;
    readonly " $refType": "OfferListItem_offer";
};
export type OfferListItem_offer$data = OfferListItem_offer;
export type OfferListItem_offer$key = {
    readonly " $data"?: OfferListItem_offer$data;
    readonly " $fragmentRefs": FragmentRefs<"OfferListItem_offer">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "OfferListItem_offer",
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
(node as any).hash = '643ee17d067f0a18641f618e74484da5';
export default node;
