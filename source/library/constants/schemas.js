import * as z from "zod";

import {
  // error input messages
  CONFIG_MUST_BE_OBJECT_MESSAGE,
  // error config messages
  LIBRARIES_SHOULD_BE_RECORD_MESSAGE,
  LIBRARIES_MUST_NOT_BE_EMPTY_MESSAGE,
  LIBRARIES_MUST_SUB_KEY_MESSAGE,
  LIBRARIES_RECORD_MUST_BE_RECORDS_MESSAGE,
  LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_MESSAGE,
  LIBRARIES_MUST_KEY_MESSAGE,
  LIBRARIES_VALUES_MUST_BE_STRINGS_MESSAGE,
  LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_MESSAGE,
} from "../../comment-variables/items.js";

import {
  configDataSubkeyRegex,
  flattenedConfigDataKeyLocalRegex,
} from "./regexes.js";

/* input schemas */

// ConfigPreSchema

export const ConfigPreSchema = z.record(z.string(), z.unknown(), {
  error: CONFIG_MUST_BE_OBJECT_MESSAGE,
});

/* config schemas */

// ConfigLibrariesSchema

export const ConfigLibrariesSchema = z
  // Voluntarily does not do additional checks on `libraries` data such as on whether all Comment Variables keys not only include at least one `#` but are also prefixed with their respective library keys when doing so. The errors pertaining to conform data are judged as both sufficient in informing and sufficient for performance.
  .record(
    // Record validations on the keys have proven unsuccessful, which is why the decision to validate the keys through `refine` is now maintained.
    z.string(),
    z
      .record(
        z.string(),
        z
          .string({
            error: LIBRARIES_VALUES_MUST_BE_STRINGS_MESSAGE,
          })
          .refine(
            (value) => {
              if (value.length && !value.trim()) return false;
              return true;
            },
            { error: LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_MESSAGE },
          ),
        {
          error: LIBRARIES_RECORD_MUST_BE_RECORDS_MESSAGE,
        },
      )
      .check((context) => {
        const secondLevelRecord = context.value;

        const secondLevelRecordKeys = Object.keys(secondLevelRecord);
        if (secondLevelRecordKeys.length === 0) {
          context.issues.push({
            message: LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_MESSAGE,
            input: context.value,
          });
        }

        for (const key of secondLevelRecordKeys) {
          if (!flattenedConfigDataKeyLocalRegex.test(key)) {
            context.issues.push({
              message: LIBRARIES_MUST_KEY_MESSAGE,
              input: context.value,
            });
          }
        }
      }),
    {
      error: LIBRARIES_SHOULD_BE_RECORD_MESSAGE,
    },
  )
  .check((context) => {
    const topLevelRecord = context.value;

    const topLevelRecordKeys = Object.keys(topLevelRecord);
    if (topLevelRecordKeys.length === 0) {
      context.issues.push({
        message: LIBRARIES_MUST_NOT_BE_EMPTY_MESSAGE,
        input: context.value,
      });
    }

    for (const key of topLevelRecordKeys) {
      if (!configDataSubkeyRegex.test(key)) {
        context.issues.push({
          message: LIBRARIES_MUST_SUB_KEY_MESSAGE,
          input: context.value,
        });
      }
    }
  })
  .optional();
