/* tslint:disable */
/* eslint-disable */
/* @relayHash a2fac5e42b82773bc56405cb1cf6b6c2 */

import { ConcreteRequest } from "relay-runtime";
export type FollowUserMutationVariables = {
    userId: string;
    followed: boolean;
};
export type FollowUserMutationResponse = {
    readonly followUser: {
        readonly user: {
            readonly id: string;
            readonly isFollowing: boolean | null;
        };
    } | null;
};
export type FollowUserMutation = {
    readonly response: FollowUserMutationResponse;
    readonly variables: FollowUserMutationVariables;
};



/*
mutation FollowUserMutation(
  $userId: ID!
  $followed: Boolean!
) {
  followUser(input: {userId: $userId, followed: $followed}) {
    user {
      id
      isFollowing
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "userId",
    "type": "ID!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "followed",
    "type": "Boolean!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "followUser",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "followed",
            "variableName": "followed"
          },
          {
            "kind": "Variable",
            "name": "userId",
            "variableName": "userId"
          }
        ]
      }
    ],
    "concreteType": "FollowUserPayload",
    "plural": false,
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "user",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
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
            "name": "isFollowing",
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
    "name": "FollowUserMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "FollowUserMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "FollowUserMutation",
    "id": null,
    "text": "mutation FollowUserMutation(\n  $userId: ID!\n  $followed: Boolean!\n) {\n  followUser(input: {userId: $userId, followed: $followed}) {\n    user {\n      id\n      isFollowing\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '8f84341d0ada2df670c20262f435e415';
export default node;
