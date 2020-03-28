/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Categories_categories = {
    readonly nodes: ReadonlyArray<{
        readonly " $fragmentRefs": FragmentRefs<"CategoryTag_category">;
    } | null> | null;
    readonly " $refType": "Categories_categories";
};
export type Categories_categories$data = Categories_categories;
export type Categories_categories$key = {
    readonly " $data"?: Categories_categories$data;
    readonly " $fragmentRefs": FragmentRefs<"Categories_categories">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Categories_categories",
  "type": "CategoryConnection",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "nodes",
      "storageKey": null,
      "args": null,
      "concreteType": "Category",
      "plural": true,
      "selections": [
        {
          "kind": "FragmentSpread",
          "name": "CategoryTag_category",
          "args": null
        }
      ]
    }
  ]
};
(node as any).hash = '0b1766a6f39e5d595fa5b17c2e2db711';
export default node;
