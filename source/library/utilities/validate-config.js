import {
  successFalse,
  successTrue,
  typeError,
  makeSuccessFalseTypeError,
  trimStringWithLimit,
  ERROR_NOT_STANDARDIZED_MESSAGE,
  ERROR_NOT_STANDARDIZED_STATUS,
} from "@lutherts/error-handling";

import {
  // error config messages
  LIBRARIES_COULDNT_ZOD_MESSAGE,
  // error config statuses
  LIBRARIES_COULDNT_ZOD_STATUS,
  // error config statuses dynamic
  MISPLACED_LIBRARY_VARIATION,
  // strings
  SUBKEY_SEPARATOR,
} from "../../comment-variables/items.js";

import {
  librariesStaticErrorMessagesSet,
  librariesStaticErrorMessages_errorStatuses,
} from "../../constants/errors/config/index.js";

import { ConfigLibrariesSchema } from "../constants/schemas.js";

/**
 * @typedef {import("../../types/index.ts").Config} Config
 * @typedef {import("../../types/index.ts").LibrariesStaticErrorMessage} LibrariesStaticErrorMessage
 */

/* validateConfig */

const libraryVariationKeyLengthLimit = 200;
const libraryKeyLengthLimit = 50;

const makeMisplacedLibraryVariationError = (
  /** @type {string} */ libraryVariationKey,
  /** @type {string} */ libraryKey,
) => {
  const trimmedLibraryVariationKey = trimStringWithLimit(
    libraryVariationKey,
    libraryVariationKeyLengthLimit,
  );
  const trimmedLibraryKey = trimStringWithLimit(
    libraryKey,
    libraryKeyLengthLimit,
  );

  const message = /** @type {const} */ (
    `ERROR. Library variation key ${trimmedLibraryVariationKey} does not start with its assigned library key (${trimmedLibraryKey}${SUBKEY_SEPARATOR}), which suggests its library variation has been misplaced.`
  );
  const status = MISPLACED_LIBRARY_VARIATION;

  return makeSuccessFalseTypeError(message, status);
};

export const validateConfig = (/** @type {Config} */ config) => {
  // Validates `config.libraries` (optional).
  const librariesRawValue = config.libraries;
  const librariesSchemaResults =
    ConfigLibrariesSchema.safeParse(librariesRawValue);

  if (!librariesSchemaResults.success) {
    return /** @type {const} */ ({
      errors: [
        {
          message: `ERROR. ${LIBRARIES_COULDNT_ZOD_MESSAGE}`,
          status: LIBRARIES_COULDNT_ZOD_STATUS,
          ...typeError,
        },
        ...librariesSchemaResults.error.issues.map((e) => {
          if (librariesStaticErrorMessagesSet.has(e.message)) {
            const staticErrorMessage =
              /** @type {LibrariesStaticErrorMessage} */ (e.message);
            return /** @type {const} */ ({
              message: staticErrorMessage,
              status:
                librariesStaticErrorMessages_errorStatuses[staticErrorMessage],
              ...typeError,
            });
          } else {
            return /** @type {const} */ ({
              message: ERROR_NOT_STANDARDIZED_MESSAGE,
              status: ERROR_NOT_STANDARDIZED_STATUS,
              ...typeError,
            });
          }
        }),
      ],
      ...successFalse,
    });
  }

  const librariesSchemaResultsData = librariesSchemaResults.data ?? null;

  // Now ensures all library variation keys, flattened, are actually unique.
  const libraryVariationKeys_libraryVariationValues =
    /** @type {Map<string, string>} */ (new Map());

  if (librariesSchemaResultsData) {
    for (const [libraryKey, libraryVariation] of Object.entries(
      librariesSchemaResultsData,
    )) {
      for (const [libraryVariationKey, libraryVariationValue] of Object.entries(
        libraryVariation,
      )) {
        if (
          !libraryVariationKey.startsWith(`${libraryKey}${SUBKEY_SEPARATOR}`)
        ) {
          const error = makeMisplacedLibraryVariationError(
            libraryVariationKey,
            libraryKey,
          );

          return error;
        }

        libraryVariationKeys_libraryVariationValues.set(
          libraryVariationKey,
          libraryVariationValue,
        );
      }
    }
  }

  return /** @type {const} */ ({
    librariesSchemaResultsData,
    libraryVariationKeys_libraryVariationValues,
    ...successTrue,
  });
};
