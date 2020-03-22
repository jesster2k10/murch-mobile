/* tslint:disable */
/* eslint-disable */
/* @relayHash a7366ccf8261063d97677847e8d64383 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type CreateListingScreenQueryVariables = {};
export type CreateListingScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"CreateListing_viewer">;
    } | null;
};
export type CreateListingScreenQuery = {
    readonly response: CreateListingScreenQueryResponse;
    readonly variables: CreateListingScreenQueryVariables;
};



/*
query CreateListingScreenQuery {
  viewer {
    ...CreateListing_viewer
    id
  }
}

fragment CreateListing_viewer on User {
  id
  shop {
    currency
    country {
      code
      id
    }
    id
  }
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
    "name": "CreateListingScreenQuery",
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
            "name": "CreateListing_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "CreateListingScreenQuery",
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
          (v0/*: any*/),
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "shop",
            "storageKey": null,
            "args": null,
            "concreteType": "Shop",
            "plural": false,
            "selections": [
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "currency",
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
                  (v0/*: any*/)
                ]
              },
              (v0/*: any*/)
            ]
          }
        ]
      }
    ]
  },
  "params": {
    "operationKind": "query",
    "name": "CreateListingScreenQuery",
    "id": null,
    "text": "query CreateListingScreenQuery {\n  viewer {\n    ...CreateListing_viewer\n    id\n  }\n}\n\nfragment CreateListing_viewer on User {\n  id\n  shop {\n    currency\n    country {\n      code\n      id\n    }\n    id\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'ebda397bff7b26be0a76be1a97a1536b';
export default node;
