/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CommentListItem_comment = {
    readonly id: string;
    readonly content: string;
    readonly createdAt: unknown | null;
    readonly liked: boolean | null;
    readonly user: {
        readonly id: string;
        readonly username: string | null;
        readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
    };
    readonly " $refType": "CommentListItem_comment";
};
export type CommentListItem_comment$data = CommentListItem_comment;
export type CommentListItem_comment$key = {
    readonly " $data"?: CommentListItem_comment$data;
    readonly " $fragmentRefs": FragmentRefs<"CommentListItem_comment">;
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
  "name": "CommentListItem_comment",
  "type": "Comment",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
    (v0/*: any*/),
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "content",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "createdAt",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "ScalarField",
      "alias": null,
      "name": "liked",
      "args": null,
      "storageKey": null
    },
    {
      "kind": "LinkedField",
      "alias": null,
      "name": "user",
      "storageKey": null,
      "args": null,
      "concreteType": "User",
      "plural": false,
      "selections": [
        (v0/*: any*/),
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "username",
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
};
})();
(node as any).hash = '090dea6de6b3120515e6b71a1f1ec541';
export default node;
