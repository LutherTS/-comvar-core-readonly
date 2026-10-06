import url from "url";
import path from "path";

import { describe, it } from "node:test";

import {
  // error input messages
  CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE,
  CONFIG_MUST_BE_OBJECT_MESSAGE,
  // function identifiers
  RESOLVE_CONFIG_READONLY_IDENTIFIER,
} from "../../../comment-variables/items.js";

import {
  assertErrorWithMessage,
  assertFailureWithMessage,
} from "../../utilities/index.js";

/**
 * @typedef {import("../../../types/index.ts").ResolveConfigReadonlyType} ResolveConfigReadonly
 */

/* inputOperationsSuite */

const currentDirectoryPath = path.dirname(url.fileURLToPath(import.meta.url));

const configFatalPath = path.join(currentDirectoryPath, "./configs/fatal.js");

const defaultNotObjectPath = path.join(
  currentDirectoryPath,
  "./configs/default-not-object.js",
);
const configNoDefaultPath = path.join(
  currentDirectoryPath,
  "./configs/no-default.js",
);

export const inputOperationsSuite = (
  /** @type {ResolveConfigReadonly} */ resolveConfigReadonly,
) => {
  describe(`${RESOLVE_CONFIG_READONLY_IDENTIFIER} - input operations`, () => {
    it(`should error if the config module is not resolved`, async () => {
      const resolveConfigReadonlyResults =
        await resolveConfigReadonly(configFatalPath);
      assertErrorWithMessage(
        resolveConfigReadonlyResults,
        CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE,
      );
    });

    it(`should fail if the default exported config is not an object`, async () => {
      const resolveConfigReadonlyResults =
        await resolveConfigReadonly(defaultNotObjectPath);
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        CONFIG_MUST_BE_OBJECT_MESSAGE,
      );
    });
    it(`should fail the same if the config module doesn't have a default export`, async () => {
      const resolveConfigReadonlyResults =
        await resolveConfigReadonly(configNoDefaultPath);
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        CONFIG_MUST_BE_OBJECT_MESSAGE,
      );
    });
  });
};
