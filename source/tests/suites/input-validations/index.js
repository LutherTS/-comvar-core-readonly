import url from "url";
import path from "path";

import { describe, it } from "node:test";

import {
  // error input messages
  CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE,
  NO_CONFIG_FILE_FOUND_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE,
  // miscellaneous
  DOT_JS,
  // function identifiers
  RESOLVE_CONFIG_READONLY_IDENTIFIER,
  // argument identifiers
  CONFIG_PATH_IDENTIFIER,
} from "../../../comment-variables/items.js";

import { assertErrorWithMessage } from "../../utilities/index.js";

/**
 * @typedef {import("../../../types/index.ts").ResolveConfigReadonlyType} ResolveConfigReadonly
 */

/* inputValidationsSuite */

const currentDirectoryPath = path.dirname(url.fileURLToPath(import.meta.url));

const notFoundPath = path.join(currentDirectoryPath, "./configs/not-found.js");
const folderJsPath = path.join(currentDirectoryPath, "./configs/folder.js");

export const inputValidationsSuite = (
  /** @type {ResolveConfigReadonly} */ resolveConfigReadonly,
) => {
  describe(`${RESOLVE_CONFIG_READONLY_IDENTIFIER} - input validations`, () => {
    it(`should error if \`${CONFIG_PATH_IDENTIFIER}\` param is not a string`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(2);
      assertErrorWithMessage(
        resolveConfigReadonlyResults,
        CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE,
      );
    });

    it(`should error if \`${CONFIG_PATH_IDENTIFIER}\` param does not end with \`${DOT_JS}\``, async () => {
      const resolveConfigReadonlyResults =
        await resolveConfigReadonly("not-javascript.ts");
      assertErrorWithMessage(
        resolveConfigReadonlyResults,
        CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE,
      );
    });

    it(`should error if \`${CONFIG_PATH_IDENTIFIER}\` param is not absolute`, async () => {
      const resolveConfigReadonlyResults =
        await resolveConfigReadonly("not-absolute.js");
      assertErrorWithMessage(
        resolveConfigReadonlyResults,
        CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE,
      );
    });

    it(`should error if \`${CONFIG_PATH_IDENTIFIER}\` is not found`, async () => {
      const resolveConfigReadonlyResults =
        await resolveConfigReadonly(notFoundPath);
      assertErrorWithMessage(
        resolveConfigReadonlyResults,
        NO_CONFIG_FILE_FOUND_MESSAGE,
      );
    });

    it(`should error if \`${CONFIG_PATH_IDENTIFIER}\` is not a file`, async () => {
      const resolveConfigReadonlyResults =
        await resolveConfigReadonly(folderJsPath);
      assertErrorWithMessage(
        resolveConfigReadonlyResults,
        CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE,
      );
    });
  });
};
