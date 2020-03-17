/* tslint:disable */
/* eslint-disable */
/* @relayHash 8708da3fa2a4fe0913cf9698ad7a2742 */

import { ConcreteRequest } from "relay-runtime";
export type DeleteAddressMutationVariables = {
    addressId: string;
};
export type DeleteAddressMutationResponse = {
    readonly deleteAddress: {
        readonly deletedAddressId: string;
    } | null;
};
export type DeleteAddressMutation = {
    readonly response: DeleteAddressMutationResponse;
    readonly variables: DeleteAddressMutationVariables;
};



/*
mutation DeleteAddressMutation(
  $addressId: ID!
) {
  deleteAddress(input: {addressId: $addressId}) {
    deletedAddressId
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "addressId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "LinkedField",
    "alias": null,
    "name": "deleteAddress",
    "storageKey": null,
    "args": [
      {
        "kind": "ObjectValue",
        "name": "input",
        "fields": [
          {
            "kind": "Variable",
            "name": "addressId",
            "variableName": "addressId"
          }
        ]
      }
    ],
    "concreteType": "DeleteAddressPayload",
    "plural": false,
    "selections": [
      {
        "kind": "ScalarField",
        "alias": null,
        "name": "deletedAddressId",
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
    "name": "DeleteAddressMutation",
    "type": "Mutation",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "operation": {
    "kind": "Operation",
    "name": "DeleteAddressMutation",
    "argumentDefinitions": (v0/*: any*/),
    "selections": (v1/*: any*/)
  },
  "params": {
    "operationKind": "mutation",
    "name": "DeleteAddressMutation",
    "id": null,
    "text": "mutation DeleteAddressMutation(\n  $addressId: ID!\n) {\n  deleteAddress(input: {addressId: $addressId}) {\n    deletedAddressId\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = '7fa54ed88d919f80ce73bd6fb46daeee';
export default node;
