/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CategoriesList_categories = {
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
    readonly " $refType": "CategoriesList_categories";
};
export type CategoriesList_categories$data = CategoriesList_categories;
export type CategoriesList_categories$key = {
    readonly " $data"?: CategoriesList_categories$data;
    readonly " $fragmentRefs": FragmentRefs<"CategoriesList_categories">;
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
(node as any).hash = '01bc194eefdc657662196ef135ddf80a';
export default node;
