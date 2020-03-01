/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoryPicker_categories = {
    readonly nodes: ReadonlyArray<{
        readonly name: string;
        readonly id: string;
        readonly subcategories: {
            readonly nodes: ReadonlyArray<{
                readonly id: string;
                readonly name: string;
                readonly subcategories: {
                    readonly nodes: ReadonlyArray<{
                        readonly id: string;
                        readonly name: string;
                    } | null> | null;
                } | null;
            } | null> | null;
        } | null;
    } | null> | null;
    readonly " $refType": "CategoryPicker_categories";
};
export type CategoryPicker_categories$data = CategoryPicker_categories;
export type CategoryPicker_categories$key = {
    readonly " $data"?: CategoryPicker_categories$data;
    readonly " $fragmentRefs": FragmentRefs<"CategoryPicker_categories">;
};



const node: ReaderFragment = (function(){
var v0 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "name",
  "args": null,
  "storageKey": null
},
v1 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Fragment",
  "name": "CategoryPicker_categories",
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
        (v0/*: any*/),
        (v1/*: any*/),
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
                (v1/*: any*/),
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
                        (v1/*: any*/),
                        (v0/*: any*/)
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = '41ea06cf7dfbeef0231d8782b1ec0c8d';
export default node;
