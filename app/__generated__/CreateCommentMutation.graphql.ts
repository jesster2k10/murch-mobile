/* tslint:disable */
/* eslint-disable */
/* @relayHash 27bd327086cae248804e4bc5ce2bca7f */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CommentableTypeEnum = "Comment" | "Listing" | "%future added value";
export type CreateCommentMutationVariables = {
    commentableType: CommentableTypeEnum;
    commentableId: string;
    content: string;
};
export type CreateCommentMutationResponse = {
    readonly createComment: {
        readonly commentEdge: {
            readonly node: {
                readonly " $fragmentRefs": FragmentRefs<"CommentListItem_comment">;
            } | null;
        } | null;
    } | null;
};
export type CreateCommentMutation = {
    readonly response: CreateCommentMutationResponse;
    readonly variables: CreateCommentMutationVariables;
};



/*
mutation CreateCommentMutation(
  $commentableType: CommentableTypeEnum!
  $commentableId: ID!
  $content: String!
) {
  createComment(input: {commentableType: $commentableType, commentableId: $commentableId, content: $content}) {
    commentEdge {
      node {
        ...CommentListItem_comment
        id
      }
    }
  }
}

fragment CommentListItem_comment on Comment {
  id
  content
  createdAt
  liked
  user {
    id
    avatar
    username
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "commentableType",
    "type": "CommentableTypeEnum!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "commentableId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "content",
    "type": "String!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "ObjectValue",
    "name": "input",
    "fields": [
      {
        "kind": "Variable",
        "name": "commentableId",
        "variableName": "commentableId"
      },
      {
        "kind": "Variable",
        "name": "commentableType",
        "variableName": "commentableType"
      },
      {
        "kind": "Variable",
        "name": "content",
        "variableName": "content"
      }
    ]
  }
],
v2 = {
  "kind": "ScalarField",
  "alias": null,
  "name": "id",
  "args": null,
  "storageKey": null
};
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "CreateCommentMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createComment",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateCommentPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "commentEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "CommentEdge",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "node",
                "storageKey": null,
                "args": null,
                "concreteType": "Comment",
                "plural": false,
                "selections": [
                  {
                    "kind": "FragmentSpread",
                    "name": "CommentListItem_comment",
                    "args": null
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateCommentMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "createComment",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": "CreateCommentPayload",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "commentEdge",
            "storageKey": null,
            "args": null,
            "concreteType": "CommentEdge",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "node",
                "storageKey": null,
                "args": null,
                "concreteType": "Comment",
                "plural": false,
                "selections": [
                  (v2/*: any*/),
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
                      (v2/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "avatar",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "username",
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
      }
    ]
  },
  "params": {
    "operationKind": "mutation",
    "name": "CreateCommentMutation",
    "id": null,
    "text": "mutation CreateCommentMutation(\n  $commentableType: CommentableTypeEnum!\n  $commentableId: ID!\n  $content: String!\n) {\n  createComment(input: {commentableType: $commentableType, commentableId: $commentableId, content: $content}) {\n    commentEdge {\n      node {\n        ...CommentListItem_comment\n        id\n      }\n    }\n  }\n}\n\nfragment CommentListItem_comment on Comment {\n  id\n  content\n  createdAt\n  liked\n  user {\n    id\n    avatar\n    username\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '05cd60b92696d712350186da25fd1e67';
export default node;
