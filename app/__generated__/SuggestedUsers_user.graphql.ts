/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type SuggestedUsers_user = {
    readonly id: string;
    readonly similarUsers: {
        readonly nodes: ReadonlyArray<{
            readonly id: string;
            readonly name: string | null;
            readonly username: string | null;
            readonly follows: boolean | null;
            readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
        } | null> | null;
    } | null;
    readonly " $refType": "SuggestedUsers_user";
};
export type SuggestedUsers_user$data = SuggestedUsers_user;
export type SuggestedUsers_user$key = {
    readonly " $data"?: SuggestedUsers_user$data;
    readonly " $fragmentRefs": FragmentRefs<"SuggestedUsers_user">;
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
  "name": "SuggestedUsers_user",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "similarUsers",
      "storageKey": null,
      "args": null,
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
              "kind": "ScalarField",
              "alias": null,
              "name": "name",
              "args": null,
              "storageKey": null
            },
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "username",
              "args": null,
              "storageKey": null
            },
            {
              "kind": "ScalarField",
              "alias": null,
              "name": "follows",
              "args": null,
              "storageKey": null
            },
            {
              "kind": "FragmentSpread",
              "name": "Avatar_user",
              "args": null
            }
          ]
        }
      ]
    }
  ]
};
})();
(node as any).hash = 'fb270a1bcc540f3401373820619a4063';
export default node;
