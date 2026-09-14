import { describe } from "node:test";

import {
  resolveConfigReadonly,
  $COMMENT,
  SUBKEY_SEPARATOR,
  DEFAULT_CONFIG_FILE_NAME,
  PACKAGE_JSON_FILE_NAME,
  configDataKeyRegex,
  configDataSubkeyRegex,
  flattenedConfigDataKeyLocalRegex,
  flattenedConfigDataKeyGlobalRegex,
  flattenedConfigDataPlaceholderLocalRegex,
  flattenedConfigDataPlaceholderGlobalRegex,
  // } from "../../source/library/index.js"; // dev
} from "../../tsdown/library/index.mjs"; // prod // DOESN'T WORK BECAUSE OF freshImport. BUNDLING MIGHT NOT BE A GOOD IDEA HERE. // Now replaced by the `import-fresh` library.
// This also means being selective about the `files` key in `package.json` in order to include neither tests nor types. // Not anymore.
/*
  "files": [
    "source/comment-variables",
    "source/constants",
    "source/library",
    "comments.config.mjs",
    "comments.config.public.mjs",
    "core-readonly.public.d.ts",
    "comments.config.public.json"
  ],
*/

import {
  // function identifiers
  RESOLVE_CONFIG_READONLY_IDENTIFIER,
} from "../comment-variables/items.js";

import { initialSuite } from "./suites/initial/index.js";
import { inputValidationsSuite } from "./suites/input-validations/index.js";
import { inputOperationsSuite } from "./suites/input-operations/index.js";
import { configValidationsSuite } from "./suites/config-validations/index.js";
import { configOperationsSuite } from "./suites/config-operations/index.js";
import { $COMMENT__Suite } from "./suites/_comment/index.js";
import { subkeySeparatorSuite } from "./suites/subkey-separator/index.js";
import { defaultConfigFileNameSuite } from "./suites/default-config-file-name/index.js";
import { packageJsonFileNameSuite } from "./suites/package-json-file-name/index.js";
import { regexSuites } from "./suites/regexes/index.js";

describe(RESOLVE_CONFIG_READONLY_IDENTIFIER, () => {
  // initial tests
  initialSuite(resolveConfigReadonly);

  // input validations tests
  inputValidationsSuite(resolveConfigReadonly);

  // input operations tests
  inputOperationsSuite(resolveConfigReadonly);

  // config validations tests
  configValidationsSuite(resolveConfigReadonly);

  // config operations tests
  configOperationsSuite(resolveConfigReadonly);
});

// constants tests
$COMMENT__Suite($COMMENT);
subkeySeparatorSuite(SUBKEY_SEPARATOR);
defaultConfigFileNameSuite(DEFAULT_CONFIG_FILE_NAME);
packageJsonFileNameSuite(PACKAGE_JSON_FILE_NAME);

// regex tests
regexSuites(
  configDataKeyRegex,
  configDataSubkeyRegex,
  flattenedConfigDataKeyLocalRegex,
  flattenedConfigDataKeyGlobalRegex,
  flattenedConfigDataPlaceholderLocalRegex,
  flattenedConfigDataPlaceholderGlobalRegex,
);
