/* tslint:disable */
/* eslint-disable */
/* @relayHash 1b723fe4c065e9f56dae192b4cc32e11 */

import { ConcreteRequest } from "relay-runtime";
export type LikeCommentMutationVariables = {
    commentId: string;
    liked: boolean;
};
export type LikeCommentMutationResponse = {
    readonly likeComment: {
        readonly comment: {
            readonly id: string;
            readonly liked: boolean | null;
        } | null;
    } | null;
};
export type LikeCommentMutation = {
    readonly response: LikeCommentMutationResponse;
    readonly variables: LikeCommentMutationVariables;
};



/*
mutation LikeCommentMutation(
  $commentId: ID!
  $liked: Boolean!
) {
  likeComment(input: {commentId: $commentId, liked: $liked}) {
    comment {
      id
      liked
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "commentId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "liked",
    "type": "Boolean!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "likeComment",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "commentId",
            "variableName": "commentId"
          },
          {
            "kind": "Variable",
            "name": "liked",
            "variableName": "liked"
          }
        ]
      }
    ],
    "concreteType": "LikeCommentPayload",
    "plural": false,
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "comment",
        "storageKey": null,
        "args": null,
        "concreteType": "Comment",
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
            "name": "liked",
            "args": null,
            "storageKey": null
          }
        ]
      }
    ]
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "LikeCommentMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "LikeCommentMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "LikeCommentMutation",
    "id": null,
    "text": "mutation LikeCommentMutation(\n  $commentId: ID!\n  $liked: Boolean!\n) {\n  likeComment(input: {commentId: $commentId, liked: $liked}) {\n    comment {\n      id\n      liked\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '9355da6d1bd5a8e802a6e7c4b013b9da';
export default node;
