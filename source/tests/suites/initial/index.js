import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // function identifiers
  RESOLVE_CONFIG_READONLY_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").ResolveConfigReadonlyType} ResolveConfigReadonly
 */

/* initialSuite */

export const initialSuite = (
  /** @type {ResolveConfigReadonly} */ resolveConfigReadonly,
) => {
  describe(`${RESOLVE_CONFIG_READONLY_IDENTIFIER} - initial`, () => {
    it("should be a function", () => {
      const resolveConfigReadonlyType = typeof resolveConfigReadonly;
      assert.strictEqual(resolveConfigReadonlyType, "function");
    });

    it.skip(`should be named \`${RESOLVE_CONFIG_READONLY_IDENTIFIER}\``, () => {
      const resolveConfigReadonlyName = resolveConfigReadonly.name;
      assert.strictEqual(
        resolveConfigReadonlyName,
        RESOLVE_CONFIG_READONLY_IDENTIFIER,
      );
    });
  });
};
