/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoryTag_category = {
    readonly id: string;
    readonly name: string;
    readonly hasSubcategories: boolean | null;
    readonly iconName: string | null;
    readonly iconType: string | null;
    readonly subcategories: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly name: string;
            readonly hasSubcategories: boolean | null;
            readonly iconName: string | null;
            readonly iconType: string | null;
        } | null> | null;
    } | null;
    readonly " $refType": "CategoryTag_category";
};
export type CategoryTag_category$data = CategoryTag_category;
export type CategoryTag_category$key = {
    readonly " $data"?: CategoryTag_category$data;
    readonly " $fragmentRefs": FragmentRefs<"CategoryTag_category">;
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
  "name": "hasSubcategories",
  "args": null,
  "storageKey": null
},
v3 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "iconName",
  "args": null,
  "storageKey": null
},
v4 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "iconType",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "CategoryTag_category",
  "type": "Category",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    (v1/*: any*/),
    (v2/*: any*/),
    (v3/*: any*/),
    (v4/*: any*/),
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
            (v2/*: any*/),
            (v3/*: any*/),
            (v4/*: any*/)
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = '5ef5b2468a345721e27da8c313f5badf';
export default node;
