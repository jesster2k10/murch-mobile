/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type SuggestionsInput_listings = {
    readonly results: ReadonlyArray<{
        readonly id: string;
        readonly title: string;
    } | null> | null;
    readonly " $refType": "SuggestionsInput_listings";
};
export type SuggestionsInput_listings$data = SuggestionsInput_listings;
export type SuggestionsInput_listings$key = {
    readonly " $data"?: SuggestionsInput_listings$data;
    readonly " $fragmentRefs": FragmentRefs<"SuggestionsInput_listings">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "SuggestionsInput_listings",
  "type": "ListingConnection",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": "results",
      "name": "nodes",
      "storageKey": null,
      "args": null,
      "concreteType": "Listing",
      "plural": true,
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
          "name": "title",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = 'cfd5851e82ed69261b0488e8251651c9';
export default node;
