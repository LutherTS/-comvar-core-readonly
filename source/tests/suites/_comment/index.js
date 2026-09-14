import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // string identifiers
  $COMMENT_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").$COMMENT__Type} $COMMENT__Type
 */

/* $COMMENT__Suite */

export const $COMMENT__Suite = (/** @type {$COMMENT__Type} */ $COMMENT) => {
  describe($COMMENT_IDENTIFIER, () => {
    // initial tests
    it(`should be a string`, () => {
      const $COMMENTType = typeof $COMMENT;
      assert.strictEqual($COMMENTType, "string");
    });
  });
};
