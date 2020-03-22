/* tslint:disable */
/* eslint-disable */
/* @relayHash eb4edd4de0dd2d1ea6514fdc2c5313ef */

import { ConcreteRequest } from "relay-runtime";
export type SignOutMutationVariables = {};
export type SignOutMutationResponse = {
    readonly signOut: {
        readonly loggedOut: boolean;
    } | null;
};
export type SignOutMutation = {
    readonly response: SignOutMutationResponse;
    readonly variables: SignOutMutationVariables;
};



/*
mutation SignOutMutation {
  signOut(input: {}) {
    loggedOut
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "signOut",
    "storageKey": "signOut(input:{})",
    "args": [
      {
        "kind": "Literal",
        "name": "input",
        "value": {}
      }
    ],
    "concreteType": "SignOutPayload",
    "plural": false,
    "selections": [
      {
        "kind": "ScalarField",
        "alias": null,
        "name": "loggedOut",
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
    "name": "SignOutMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": (v0/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "SignOutMutation",
    "argumentDefinitions": [],
    "selections": (v0/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "SignOutMutation",
    "id": null,
    "text": "mutation SignOutMutation {\n  signOut(input: {}) {\n    loggedOut\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'd98322e9b0051fffa3919d8452df4e41';
export default node;
