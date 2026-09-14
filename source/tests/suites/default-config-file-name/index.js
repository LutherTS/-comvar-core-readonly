import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // string identifiers
  DEFAULT_CONFIG_FILE_NAME_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").DefaultConfigFileName} DefaultConfigFileName
 */

/* defaultConfigFileNameSuite */

export const defaultConfigFileNameSuite = (
  /** @type {DefaultConfigFileName} */ defaultConfigFileName,
) => {
  describe(DEFAULT_CONFIG_FILE_NAME_IDENTIFIER, () => {
    // initial tests
    it(`should be a string`, () => {
      const defaultConfigFileNameType = typeof defaultConfigFileName;
      assert.strictEqual(defaultConfigFileNameType, "string");
    });
  });
};
