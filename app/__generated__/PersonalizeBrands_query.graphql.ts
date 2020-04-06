/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type PersonalizeBrands_query = {
    readonly brands: {
        readonly edges: ReadonlyArray<{
            readonly node: {
                readonly id: string;
                readonly name: string;
            } | null;
        } | null> | null;
    } | null;
    readonly " $refType": "PersonalizeBrands_query";
};
export type PersonalizeBrands_query$data = PersonalizeBrands_query;
export type PersonalizeBrands_query$key = {
    readonly " $data"?: PersonalizeBrands_query$data;
    readonly " $fragmentRefs": FragmentRefs<"PersonalizeBrands_query">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "PersonalizeBrands_query",
  "type": "Query",
  "metadata": null,
  "argumentDefinitions": [
    {
      "kind": "LocalArgument",
      "name": "count",
      "type": "Int",
      "defaultValue": 15
    },
    {
      "kind": "LocalArgument",
      "name": "random",
      "type": "Boolean",
      "defaultValue": false
    }
  ],
  "selections": [
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "brands",
      "storageKey": null,
      "args": [
        {
          "kind": "Variable",
          "name": "first",
          "variableName": "count"
        },
        {
          "kind": "Literal",
          "name": "query",
          "value": "*"
        },
        {
          "kind": "Variable",
          "name": "random",
          "variableName": "random"
        }
      ],
      "concreteType": "BrandConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "edges",
          "storageKey": null,
          "args": null,
          "concreteType": "BrandEdge",
          "plural": true,
          "selections": [
            {
              "kind": "LinkedField",
              "alias": null,
              "name": "node",
              "storageKey": null,
              "args": null,
              "concreteType": "Brand",
              "plural": false,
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
        }
      ]
    }
  ]
};
(node as any).hash = '7f03872c5c20b18452e29754372da7e4';
export default node;
