/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type ListingsHeader_category = {
    readonly id: string;
    readonly subcategories: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly name: string;
        } | null> | null;
    } | null;
    readonly " $refType": "ListingsHeader_category";
};
export type ListingsHeader_category$data = ListingsHeader_category;
export type ListingsHeader_category$key = {
    readonly " $data"?: ListingsHeader_category$data;
    readonly " $fragmentRefs": FragmentRefs<"ListingsHeader_category">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "ListingsHeader_category",
  "type": "Category",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "subcategories",
      "storageKey": null,
      "args": null,
      "concreteType": "CategoryConnection",
      "plural": false,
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
            (v0/*: any*/),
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
    }
  ]
};
})();
(node as any).hash = '1b6d714ded572d5772257676705dfc01';
export default node;
