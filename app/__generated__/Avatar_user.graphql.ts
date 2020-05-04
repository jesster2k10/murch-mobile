/* tslint:disable */
/* eslint-disable */

import { ReaderFragment } from "relay-runtime";
import { FragmentRefs } from "relay-runtime";
export type Avatar_user = {
    readonly avatar: {
        readonly url: string;
        readonly dominantColor: string | null;
    } | null;
    readonly " $refType": "Avatar_user";
};
export type Avatar_user$data = Avatar_user;
export type Avatar_user$key = {
    readonly " $data"?: Avatar_user$data;
    readonly " $fragmentRefs": FragmentRefs<"Avatar_user">;
};



const node: ReaderFragment = {
  "kind": "Fragment",
  "name": "Avatar_user",
  "type": "User",
  "metadata": null,
  "argumentDefinitions": [],
  "selections": [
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
        },
        {
          "kind": "ScalarField",
          "alias": null,
          "name": "dominantColor",
          "args": null,
          "storageKey": null
        }
      ]
    }
  ]
};
(node as any).hash = '660120a879eae7728b46cb825b557c83';
export default node;
