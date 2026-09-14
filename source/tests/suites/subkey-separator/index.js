import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // string identifiers
  SUBKEY_SEPARATOR_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").SubkeySeparator} SubkeySeparator
 */

/* subkeySeparatorSuite */

export const subkeySeparatorSuite = (
  /** @type {SubkeySeparator} */ subkeySeparator,
) => {
  describe(SUBKEY_SEPARATOR_IDENTIFIER, () => {
    // initial tests
    it(`should be a string`, () => {
      const subkeySeparatorType = typeof subkeySeparator;
      assert.strictEqual(subkeySeparatorType, "string");
    });
  });
};
