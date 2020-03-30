/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Brands_brands = {
    readonly nodes: ReadonlyArray<{
        readonly id: string;
        readonly name: string;
    } | null> | null;
    readonly " $refType": "Brands_brands";
};
export type Brands_brands$data = Brands_brands;
export type Brands_brands$key = {
    readonly " $data"?: Brands_brands$data;
    readonly " $fragmentRefs": FragmentRefs<"Brands_brands">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Brands_brands",
  "type": "BrandConnection",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "nodes",
      "storageKey": null,
      "args": null,
      "concreteType": "Brand",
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
(node as any).hash = 'bf5f98e3a8e19922ee31dea4a5c06a42';
export default node;
