/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ExploreCategories_categories = {
    readonly nodes: ReadonlyArray<{
        readonly id: string;
        readonly name: string;
    } | null> | null;
    readonly " $refType": "ExploreCategories_categories";
};
export type ExploreCategories_categories$data = ExploreCategories_categories;
export type ExploreCategories_categories$key = {
    readonly " $data"?: ExploreCategories_categories$data;
    readonly " $fragmentRefs": FragmentRefs<"ExploreCategories_categories">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "ExploreCategories_categories",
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
          "kind": "ScalarField",
          "alias": null,
          "name": "id",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "name",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = '39d75e3538afb73f0fd110f10cb2df16';
export default node;
