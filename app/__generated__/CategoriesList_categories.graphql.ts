/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoriesList_categories = {
    readonly nodes: ReadonlyArray<{
        readonly id: string;
        readonly name: string;
        readonly hasSubcategories: boolean | null;
        readonly nestedName: string;
    } | null> | null;
    readonly " $refType": "CategoriesList_categories";
};
export type CategoriesList_categories$data = CategoriesList_categories;
export type CategoriesList_categories$key = {
    readonly " $data"?: CategoriesList_categories$data;
    readonly " $fragmentRefs": FragmentRefs<"CategoriesList_categories">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "CategoriesList_categories",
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
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "hasSubcategories",
          "args": null,
          "storageKey": null
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "nestedName",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = '2779f030d976d2f3dae2c3202d6c654f';
export default node;
