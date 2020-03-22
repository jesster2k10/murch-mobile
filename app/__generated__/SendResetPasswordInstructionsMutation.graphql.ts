/* tslint:disable */
/* eslint-disable */
/* @relayHash 45a2b37ad372f7906aa0404674cb4ed0 */

import { ConcreteRequest } from "relay-runtime";
export type SendResetPasswordInstructionsMutationVariables = {
    email: string;
};
export type SendResetPasswordInstructionsMutationResponse = {
    readonly sendResetPasswordInstructions: {
        readonly sent: boolean;
    } | null;
};
export type SendResetPasswordInstructionsMutation = {
    readonly response: SendResetPasswordInstructionsMutationResponse;
    readonly variables: SendResetPasswordInstructionsMutationVariables;
};



/*
mutation SendResetPasswordInstructionsMutation(
  $email: String!
) {
  sendResetPasswordInstructions(input: {email: $email}) {
    sent
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "email",
    "type": "String!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "sendResetPasswordInstructions",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "email",
            "variableName": "email"
          }
        ]
      }
    ],
    "concreteType": "SendResetPasswordInstructionsPayload",
    "plural": false,
    "selections": [
      {
        "kind": "ScalarField",
        "alias": null,
        "name": "sent",
        "args": null,
        "storageKey": null
      }
    ]
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "SendResetPasswordInstructionsMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "SendResetPasswordInstructionsMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "SendResetPasswordInstructionsMutation",
    "id": null,
    "text": "mutation SendResetPasswordInstructionsMutation(\n  $email: String!\n) {\n  sendResetPasswordInstructions(input: {email: $email}) {\n    sent\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '4bd1f8890e47237beb0b092ea84a9663';
export default node;
