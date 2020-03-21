/* tslint:disable */
/* eslint-disable */
/* @relayHash e17b192cdd0db6a28389f35a00c49490 */

import { ConcreteRequest } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type EditMediaScreenQueryVariables = {
    listingId: string;
};
export type EditMediaScreenQueryResponse = {
    readonly listing: {
        readonly " $fragmentRefs": FragmentRefs<"EditMedia_listing">;
    } | null;
};
export type EditMediaScreenQuery = {
    readonly response: EditMediaScreenQueryResponse;
    readonly variables: EditMediaScreenQueryVariables;
};



/*
query EditMediaScreenQuery(
  $listingId: ID!
) {
  listing: node(id: $listingId) {
    __typename
    ...EditMedia_listing
    id
  }
}

fragment EditMedia_listing on Listing {
  id
  media(variant: medium) {
    url
    position
    type
  }
}
*/

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "kind": "LocalArgument",
    "name": "listingId",
    "type": "ID!",
    "defaultValue": null
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "id",
    "variableName": "listingId"
  }
];
return {
  "kind": "Request",
  "fragment": {
    "kind": "Fragment",
    "name": "EditMediaScreenQuery",
    "type": "Query",
    "metadata": null,
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "listing",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "FragmentSpread",
            "name": "EditMedia_listing",
            "args": null
          }
        ]
      }
    ]
  },
  "operation": {
    "kind": "Operation",
    "name": "EditMediaScreenQuery",
    "argumentDefinitions": (v0/*: any*/),
    "selections": [
      {
        "kind": "LinkedField",
        "alias": "listing",
        "name": "node",
        "storageKey": null,
        "args": (v1/*: any*/),
        "concreteType": null,
        "plural": false,
        "selections": [
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "__typename",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "ScalarField",
            "alias": null,
            "name": "id",
            "args": null,
            "storageKey": null
          },
          {
            "kind": "InlineFragment",
            "type": "Listing",
            "selections": [
              {
                "kind": "LinkedField",
                "alias": null,
                "name": "media",
                "storageKey": "media(variant:\"medium\")",
                "args": [
                  {
                    "kind": "Literal",
                    "name": "variant",
                    "value": "medium"
                  }
                ],
                "concreteType": "Attachment",
                "plural": true,
                "selections": [
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "url",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "position",
                    "args": null,
                    "storageKey": null
                  },
                  {
                    "kind": "ScalarField",
                    "alias": null,
                    "name": "type",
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
  },
  "params": {
    "operationKind": "query",
    "name": "EditMediaScreenQuery",
    "id": null,
    "text": "query EditMediaScreenQuery(\n  $listingId: ID!\n) {\n  listing: node(id: $listingId) {\n    __typename\n    ...EditMedia_listing\n    id\n  }\n}\n\nfragment EditMedia_listing on Listing {\n  id\n  media(variant: medium) {\n    url\n    position\n    type\n  }\n}\n",
    "metadata": {}
  }
};
})();
(node as any).hash = 'a0e35da40224bcbe7e22bbd4a289d083';
export default node;
