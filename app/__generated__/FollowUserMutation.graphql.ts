/* tslint:disable */
/* eslint-disable */
/* @relayHash 9379dfea5c99098b3798dd75c258bb7a */

import { ConcreteRequest } from "relay-runtime";
export type FollowUserMutationVariables = {
    userId: string;
    followed: boolean;
};
export type FollowUserMutationResponse = {
    readonly followUser: {
        readonly user: {
            readonly id: string;
            readonly follows: boolean | null;
            readonly followersCount: number | null;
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
      follows
      followersCount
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
            "name": "follows",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "followersCount",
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
    "text": "mutation FollowUserMutation(\n  $userId: ID!\n  $followed: Boolean!\n) {\n  followUser(input: {userId: $userId, followed: $followed}) {\n    user {\n      id\n      follows\n      followersCount\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'f7a2e6b96399a7f5ca61d37152646681';
export default node;
