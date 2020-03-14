/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Category_category = {
    readonly id: string;
    readonly name: string;
    readonly nestedName: string;
    readonly subcategories: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly name: string;
            readonly hasSubcategories: boolean | null;
            readonly nestedName: string;
        } | null> | null;
    } | null;
    readonly " $refType": "Category_category";
};
export type Category_category$data = Category_category;
export type Category_category$key = {
    readonly " $data"?: Category_category$data;
    readonly " $fragmentRefs": FragmentRefs<"Category_category">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
},
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "nestedName",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "Category_category",
  "type": "Category",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    (v1/*: any*/),
    (v2/*: any*/),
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
            (v1/*: any*/),
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "hasSubcategories",
              "args": null,
              "storageKey": null
            },
            (v2/*: any*/)
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'd217939dc766d73a59cac2f9f0f6fdee';
export default node;
