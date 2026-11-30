import fs from "fs";
import path from "path";

import {
  successTrue,
  makeSuccessFalseTypeError,
} from "@lutherts/error-handling";

import createImportFresh from "import-fresh";

import {
  // error input messages
  CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE,
  NO_CONFIG_FILE_FOUND_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE,
  CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE,
  // miscellaneous
  DOT_JS,
} from "../../comment-variables/items.js";

import { inputStaticErrorMessages_errorStatuses } from "../../constants/errors/input/index.js";

/**
 * @typedef {import("../../types/index.ts").ConfigModule} ConfigModule
 */

/* validateInput */

const importFresh = createImportFresh(import.meta.url);

export const validateInput = async (/** @type {string} */ configPath) => {
  // Checks if the input argument is a string.
  if (typeof configPath !== "string") {
    return makeSuccessFalseTypeError(
      `ERROR. ${CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE}`,
      inputStaticErrorMessages_errorStatuses[
        CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE
      ],
    );
  }

  // Checks if the config path is strictly JavaScript (.js only).
  const configExtension = path.extname(configPath);
  if (configExtension !== DOT_JS) {
    return makeSuccessFalseTypeError(
      `ERROR. ${CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE}`,
      inputStaticErrorMessages_errorStatuses[
        CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE
      ],
    );
  }

  // Also checks if the config path is actually absolute.
  const isAbsolute = path.isAbsolute(configPath);
  if (!isAbsolute) {
    return makeSuccessFalseTypeError(
      `ERROR. ${CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE}`,
      inputStaticErrorMessages_errorStatuses[
        CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE
      ],
    );
  }

  // Checks if the file exists.
  if (!fs.existsSync(configPath)) {
    return makeSuccessFalseTypeError(
      `ERROR. ${NO_CONFIG_FILE_FOUND_MESSAGE}`,
      inputStaticErrorMessages_errorStatuses[NO_CONFIG_FILE_FOUND_MESSAGE], // This effectively never happens when using @comvar/cli. The CLI tool intercepts the configPath and creates a template path if no config path is found.
    );
  }

  // Actually needs to check if the file, is actually a file, because it is entirely possible to name a folder "folder.js".
  const isFile = fs.statSync(configPath).isFile();
  if (!isFile) {
    return makeSuccessFalseTypeError(
      `ERROR. ${CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE}`,
      inputStaticErrorMessages_errorStatuses[
        CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE
      ],
    );
  }

  // Acquires the config from the file through a fresh import (cache-free). This updated version does not use serialization, allowing for functions (notably "template functions") to be passed.
  let configModule = /** @type {ConfigModule} */ ({});

  try {
    const importFreshResults = await importFresh(configPath);
    configModule.default = importFreshResults.default;
    configModule.code = fs.readFileSync(configPath, "utf8");
  } catch (error) {
    console.error(error); // There may be interop issues when importing CommonJS files, which happened to me with libraryVariables. But the truth is, library variables should preferably be provided via JSON. Importing via JS literally results in importing and resolving entire packages just to get that data.
    return makeSuccessFalseTypeError(
      `ERROR. ${CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE}`,
      inputStaticErrorMessages_errorStatuses[
        CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE
      ],
    );
  }

  return /** @type {const} */ ({
    configModule,
    ...successTrue,
  });
};
