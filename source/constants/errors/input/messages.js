import { errorsInputMessages } from "../../../comment-variables/index.js";

/* input error messages */

export {
  CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE,
  NO_CONFIG_FILE_FOUND_MESSAGE,
  CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE,
  CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE,
} from "../../../comment-variables/items.js";

export const configPathSupposedToBeString =
  errorsInputMessages.configPathSupposedToBeString.value;
export const configPathSupposedToBeDotJs =
  errorsInputMessages.configPathSupposedToBeDotJs.value;
export const configPathSupposedToBeAbsolute =
  errorsInputMessages.configPathSupposedToBeAbsolute.value;
export const noConfigFileFound = errorsInputMessages.noConfigFileFound.value;
export const configPathSupposedToBeFile =
  errorsInputMessages.configPathSupposedToBeFile.value;
export const configModuleCouldntResolve =
  errorsInputMessages.configModuleCouldntResolve.value;

/* messages for static errors - config (pre) */

export { CONFIG_COULDNT_PRE_ZOD_MESSAGE } from "../../../comment-variables/items.js";

export const configCouldntPreZod =
  errorsInputMessages.configCouldntPreZod.value;

// zod static error messages

import { CONFIG_MUST_BE_OBJECT_MESSAGE } from "../../../comment-variables/items.js";
export { CONFIG_MUST_BE_OBJECT_MESSAGE };

export const configMustBeObject = errorsInputMessages.configMustBeObject.value;

// static error messages arrays and sets

// export const configPreStaticErrorMessages = /** @type {const} */ ([
//   CONFIG_MUST_BE_OBJECT_MESSAGE,
// ]);
// export const configPreStaticErrorMessagesSet = new Set(
//   configPreStaticErrorMessages,
// );
