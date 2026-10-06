import url from "url";
import path from "path";

import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // error config messages
  LIBRARIES_SHOULD_BE_RECORD_MESSAGE,
  LIBRARIES_MUST_NOT_BE_EMPTY_MESSAGE,
  LIBRARIES_MUST_SUBKEY_MESSAGE,
  LIBRARIES_RECORD_MUST_BE_RECORDS_MESSAGE,
  LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_MESSAGE,
  LIBRARIES_MUST_KEY_MESSAGE,
  LIBRARIES_VALUES_MUST_BE_STRINGS_MESSAGE,
  LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_MESSAGE,
  // error config statuses dynamic
  MISPLACED_LIBRARY_VARIATION,
  // function identifiers
  RESOLVE_CONFIG_READONLY_IDENTIFIER,
  // property identifiers
  LIBRARIES_IDENTIFIER,
} from "../../../comment-variables/items.js";

import {
  assertFailureWithMessage,
  assertFailureWithStatus,
} from "../../utilities/index.js";

/**
 * @typedef {import("../../../types/index.ts").ResolveConfigReadonlyType} ResolveConfigReadonly
 */

/* configValidationsSuite */

const currentDirectoryPath = path.dirname(url.fileURLToPath(import.meta.url));

const librariesKeyNotRecordPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-not-record.js",
);
const librariesKeyEmptyPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-empty.js",
);
const librariesKeyNotSubkeyPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-not-subkey.js",
);
const librariesKeyNotRecordsPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-not-records.js",
);
const librariesKeyRecordsEmptyPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-records-empty.js",
);
const librariesKeyNotKeyPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-not-key.js",
);
const librariesKeyNotStringsPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-not-strings.js",
);
const librariesKeyEmptyStringsPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-empty-strings.js",
);
const librariesKeyEmptyTrimmedPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-key-empty-trimmed.js",
);
const librariesMisplacedPath = path.join(
  currentDirectoryPath,
  "./configs/libraries-misplaced.js",
);

export const configValidationsSuite = (
  /** @type {ResolveConfigReadonly} */ resolveConfigReadonly,
) => {
  describe(`${RESOLVE_CONFIG_READONLY_IDENTIFIER} - config validations`, () => {
    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's value, when provided, is not a record`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyNotRecordPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_SHOULD_BE_RECORD_MESSAGE,
      );
    });
    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's value is an empty record`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyEmptyPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_MUST_NOT_BE_EMPTY_MESSAGE,
      );
    });
    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's record has keys not subkey-conform`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyNotSubkeyPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_MUST_SUBKEY_MESSAGE,
      );
    });
    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's record's values are not records`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyNotRecordsPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_RECORD_MUST_BE_RECORDS_MESSAGE,
      );
    });
    it(`should fail if any of the config's \`${LIBRARIES_IDENTIFIER}\` key's record's records is empty`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyRecordsEmptyPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_MESSAGE,
      );
    });
    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's record's records have keys not key-conform`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyNotKeyPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_MUST_KEY_MESSAGE,
      );
    });
    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's record's records' values are not strings`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyNotStringsPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_VALUES_MUST_BE_STRINGS_MESSAGE,
      );
    });

    it(`should actually pass if the config's \`${LIBRARIES_IDENTIFIER}\` key's record's records' values are empty strings`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyEmptyStringsPath,
      );
      assert.strictEqual(resolveConfigReadonlyResults.success, true);
    });

    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's record's records' values are empty trimmed`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesKeyEmptyTrimmedPath,
      );
      assertFailureWithMessage(
        resolveConfigReadonlyResults,
        LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_MESSAGE,
      );
    });
    it(`should fail if the config's \`${LIBRARIES_IDENTIFIER}\` key's record's records' keys do not start with their assign library key`, async () => {
      const resolveConfigReadonlyResults = await resolveConfigReadonly(
        librariesMisplacedPath,
      );
      assertFailureWithStatus(
        resolveConfigReadonlyResults,
        MISPLACED_LIBRARY_VARIATION,
      );
    });
  });
};
