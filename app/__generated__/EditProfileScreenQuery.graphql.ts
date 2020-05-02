/* tslint:disable */
/* eslint-disable */
/* @relayHash 501350370b130d7baccb15e2734465a5 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type EditProfileScreenQueryVariables = {};
export type EditProfileScreenQueryResponse = {
    readonly viewer: {
        readonly " $fragmentRefs": FragmentRefs<"EditProfile_viewer">;
    } | null;
};
export type EditProfileScreenQuery = {
    readonly response: EditProfileScreenQueryResponse;
    readonly variables: EditProfileScreenQueryVariables;
};



/*
query EditProfileScreenQuery {
  viewer {
    ...EditProfile_viewer
    id
  }
}

fragment EditProfile_viewer on User {
  id
  username
  name
  firstName
  lastName
  dateOfBirth: birthday
  avatar {
    url
  }
  bio
  shopAttributes: shop {
    currency
    vacationEnabled
    vacationUntill
    vacationMessage
    announcement
    policyWelcome
    policyAdditional
    policyShipping
    policyRefunds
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
    "name": "EditProfileScreenQuery",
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
            "name": "EditProfile_viewer",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "EditProfileScreenQuery",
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
            "kind": "ScalarField",
            "alias": null,
            "name": "username",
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
            "alias": "dateOfBirth",
            "name": "birthday",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "LinkedField",
            "alias": null,
            "name": "avatar",
            "storageKey": null,
            "args": null,
            "concreteType": "Attachment",
            "plural": false,
            "selections": [
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "url",
                "args": null,
                "storageKey": null
              }
            ]
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "bio",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "LinkedField",
            "alias": "shopAttributes",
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
                "kind": "ScalarField",
                "alias": null,
                "name": "vacationEnabled",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "vacationUntill",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "vacationMessage",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "announcement",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "policyWelcome",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "policyAdditional",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "policyShipping",
                "args": null,
                "storageKey": null
              },
              {
                "kind": "ScalarField",
                "alias": null,
                "name": "policyRefunds",
                "args": null,
                "storageKey": null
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
    "name": "EditProfileScreenQuery",
    "id": null,
    "text": "query EditProfileScreenQuery {\n  viewer {\n    ...EditProfile_viewer\n    id\n  }\n}\n\nfragment EditProfile_viewer on User {\n  id\n  username\n  name\n  firstName\n  lastName\n  dateOfBirth: birthday\n  avatar {\n    url\n  }\n  bio\n  shopAttributes: shop {\n    currency\n    vacationEnabled\n    vacationUntill\n    vacationMessage\n    announcement\n    policyWelcome\n    policyAdditional\n    policyShipping\n    policyRefunds\n    id\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'b6af95fd497cce7f68281b726be251b2';
export default node;
