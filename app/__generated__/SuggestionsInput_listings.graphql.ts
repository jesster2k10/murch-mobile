/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type SuggestionsInput_listings = {
    readonly nodes: ReadonlyArray<{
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
      "alias": null,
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
(node as any).hash = 'b1b1fa56ebd34fb00f9def571a456730';
export default node;
