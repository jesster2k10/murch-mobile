/* tslint:disable */
/* eslint-disable */
/* @relayHash 975becff2ed800d5f34e863a186ce55e */

import { ConcreteRequest } from "relay-runtime";
export type ChangePasswordMutationVariables = {
    password: string;
    passwordConfirmation: string;
};
export type ChangePasswordMutationResponse = {
    readonly changePassword: {
        readonly changed: boolean;
        readonly errors: {
            readonly fullMessages: ReadonlyArray<string>;
        } | null;
    } | null;
};
export type ChangePasswordMutation = {
    readonly response: ChangePasswordMutationResponse;
    readonly variables: ChangePasswordMutationVariables;
};



/*
mutation ChangePasswordMutation(
  $password: String!
  $passwordConfirmation: String!
) {
  changePassword(input: {password: $password, passwordConfirmation: $passwordConfirmation}) {
    changed
    errors {
      fullMessages
    }
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "password",
    "type": "String!",
    "defaultValue": null
  },
  {
    "kind": "LocalArgument",
    "name": "passwordConfirmation",
    "type": "String!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "changePassword",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "password",
            "variableName": "password"
          },
          {
            "kind": "Variable",
            "name": "passwordConfirmation",
            "variableName": "passwordConfirmation"
          }
        ]
      }
    ],
    "concreteType": "ChangePasswordPayload",
    "plural": false,
    "selections": [
      {
        "kind": "ScalarField",
        "alias": null,
        "name": "changed",
        "args": null,
        "storageKey": null
      },
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "errors",
        "storageKey": null,
        "args": null,
        "concreteType": "ValidationErrors",
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "fullMessages",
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
    "name": "ChangePasswordMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "ChangePasswordMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "ChangePasswordMutation",
    "id": null,
    "text": "mutation ChangePasswordMutation(\n  $password: String!\n  $passwordConfirmation: String!\n) {\n  changePassword(input: {password: $password, passwordConfirmation: $passwordConfirmation}) {\n    changed\n    errors {\n      fullMessages\n    }\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '61aedb2ae0f41e38fddf004fe17426df';
export default node;
