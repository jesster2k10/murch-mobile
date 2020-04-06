/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type RecommendedUsers_viewer = {
    readonly id: string;
    readonly recommendedUsers: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly " $fragmentRefs": FragmentRefs<"UserCard_user">;
        } | null> | null;
    };
    readonly " $refType": "RecommendedUsers_viewer";
};
export type RecommendedUsers_viewer$data = RecommendedUsers_viewer;
export type RecommendedUsers_viewer$key = {
    readonly " $data"?: RecommendedUsers_viewer$data;
    readonly " $fragmentRefs": FragmentRefs<"RecommendedUsers_viewer">;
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
  "name": "RecommendedUsers_viewer",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "recommendedUsers",
      "storageKey": "recommendedUsers(first:5)",
      "args": [
        {
          "kind": "Literal",
          "name": "first",
          "value": 5
        }
      ],
      "concreteType": "UserConnection",
      "plural": false,
      "selections": [
        {
          "kind": "LinkedField",
          "alias": null,
          "name": "nodes",
          "storageKey": null,
          "args": null,
          "concreteType": "User",
          "plural": true,
          "selections": [
            (v0/*: any*/),
            {
              "kind": "FragmentSpread",
              "name": "UserCard_user",
              "args": null
            }
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'c2713c63384b4f24e02b53bc64dfa4c1';
export default node;
