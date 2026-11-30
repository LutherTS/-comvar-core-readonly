import {
  successFalse,
  successTrue,
  typeError,
  ERROR_NOT_STANDARDIZED_MESSAGE,
  ERROR_NOT_STANDARDIZED_STATUS,
} from "@lutherts/error-handling";

import {
  // error input messages
  CONFIG_COULDNT_PRE_ZOD_MESSAGE,
  // error input statuses
  CONFIG_COULDNT_PRE_ZOD_STATUS,
} from "../../comment-variables/items.js";

import {
  configPreStaticErrorMessagesSet,
  configPreStaticErrorMessages_errorStatuses,
} from "../../constants/errors/input/index.js";

import { ConfigPreSchema } from "../constants/schemas.js";

/**
 * @typedef {import("../../types/index.ts").ConfigModule} ConfigModule
 * @typedef {import("../../types/index.ts").ConfigPreStaticErrorMessage} ConfigPreStaticErrorMessage
 */

/* preValidateConfig */

export const preValidateConfig = (/** @type {ConfigModule} */ configModule) => {
  // Pre-validates the config (required).
  const configRaw = configModule.default;
  const configPreSchemaResults = ConfigPreSchema.safeParse(configRaw);

  if (!configPreSchemaResults.success) {
    // This is going to be made by hand across schemas due to type casting.
    return /** @type {const} */ ({
      errors: [
        {
          message: `ERROR. ${CONFIG_COULDNT_PRE_ZOD_MESSAGE}`,
          status: CONFIG_COULDNT_PRE_ZOD_STATUS,
          ...typeError,
        },
        ...configPreSchemaResults.error.issues.map((e) => {
          if (configPreStaticErrorMessagesSet.has(e.message)) {
            // If the message is known, so is the status.
            const staticErrorMessage =
              /** @type {ConfigPreStaticErrorMessage} */ (e.message);
            return /** @type {const} */ ({
              message: staticErrorMessage,
              status:
                configPreStaticErrorMessages_errorStatuses[staticErrorMessage],
              ...typeError,
            });
          } else {
            // If neither the message nor the status is known, the error is considered unstandardized.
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

  const config = configPreSchemaResults.data;

  // Now returns the code of the config module, as obtained from freshImport.
  const { code } = configModule;

  return /** @type {const} */ ({
    config: /** @type {Record<string, unknown>} */ (config.default ?? config), // because some config, notable in Next.js, may be imported in some kind of CJS, which accesses it's data at a default property
    code,
    ...successTrue,
  });
};
