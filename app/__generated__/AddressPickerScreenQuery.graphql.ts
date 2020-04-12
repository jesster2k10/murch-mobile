/* tslint:disable */
/* eslint-disable */
/* @relayHash 6732148bd2342206363f6f51841736d5 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type AddressPickerScreenQueryVariables = {};
export type AddressPickerScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"AddressPickerList_viewer">;
    } | null;
};
export type AddressPickerScreenQuery = {
    readonly response: AddressPickerScreenQueryResponse;
    readonly variables: AddressPickerScreenQueryVariables;
};



/*
query AddressPickerScreenQuery {
  viewer {
    ...AddressPickerList_viewer
    id
  }
}

fragment AddressPickerList_viewer on User {
  addresses(first: 10000) {
    edges {
      node {
        ...AddressRow_address
        id
      }
    }
  }
}

fragment AddressRow_address on Address {
  id
  line1
  line2
  firstName
  lastName
  company
  city
  postalCode
  country {
    code
    name
    id
  }
  state
}
*/

const node: ConcreteRequest = (function(){
var v0 = {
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
    "name": "AddressPickerScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "AddressPickerList_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "AddressPickerScreenQuery",
    "argumentDefinitions": [],
    "selections": [
      {
        "kind": "LinkedField",
        "alias": null,
        "name": "viewer",
        "storageKey": null,
        "args": null,
        "concreteType": "User",
        "plural": false,
        "selections": [
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "addresses",
            "storageKey": "addresses(first:10000)",
            "args": [
              {
                "kind": "Literal",
                "name": "first",
                "value": 10000
              }
            ],
            "concreteType": "AddressConnection",
            "plural": false,
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "edges",
                "storageKey": null,
                "args": null,
                "concreteType": "AddressEdge",
                "plural": true,
                "selections": [
                  {
                    "kind": "LinkedField",
                    "alias": null,
                    "name": "node",
                    "storageKey": null,
                    "args": null,
                    "concreteType": "Address",
                    "plural": false,
                    "selections": [
                      (v0/*: any*/),
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "line1",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "line2",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "firstName",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "lastName",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "company",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "city",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "postalCode",
                        "args": null,
                        "storageKey": null
                      },
                      {
                        "kind": "LinkedField",
                        "alias": null,
                        "name": "country",
                        "storageKey": null,
                        "args": null,
                        "concreteType": "Country",
                        "plural": false,
                        "selections": [
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "code",
                            "args": null,
                            "storageKey": null
                          },
                          {
                            "kind": "ScalarField",
                            "alias": null,
                            "name": "name",
                            "args": null,
                            "storageKey": null
                          },
                          (v0/*: any*/)
                        ]
                      },
                      {
                        "kind": "ScalarField",
                        "alias": null,
                        "name": "state",
                        "args": null,
                        "storageKey": null
                      }
                    ]
                  }
                ]
              }
            ]
          },
          (v0/*: any*/)
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "AddressPickerScreenQuery",
    "id": null,
    "text": "query AddressPickerScreenQuery {\n  viewer {\n    ...AddressPickerList_viewer\n    id\n  }\n}\n\nfragment AddressPickerList_viewer on User {\n  addresses(first: 10000) {\n    edges {\n      node {\n        ...AddressRow_address\n        id\n      }\n    }\n  }\n}\n\nfragment AddressRow_address on Address {\n  id\n  line1\n  line2\n  firstName\n  lastName\n  company\n  city\n  postalCode\n  country {\n    code\n    name\n    id\n  }\n  state\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'edb855a4a45f19a7823c0e778c56406c';
export default node;
