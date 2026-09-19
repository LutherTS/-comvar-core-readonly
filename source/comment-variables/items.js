import {
  errorInputMessages,
  errorInputStatuses,
  errorConfigMessages,
  errorConfigStatuses,
  errorConfigStatusesDynamic,
  miscellaneous,
  strings,
  stringIdentifiers,
  regexIdentifiers,
  functionIdentifiers,
  argumentIdentifiers,
  propertyIdentifiers,
} from "./groups.js";

/* error input messages */

export const CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE =
  errorInputMessages.configPathSupposedToBeString.value;
export const CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE =
  errorInputMessages.configPathSupposedToBeDotJs.value;
export const CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE =
  errorInputMessages.configPathSupposedToBeAbsolute.value;
export const NO_CONFIG_FILE_FOUND_MESSAGE =
  errorInputMessages.noConfigFileFound.value;
export const CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE =
  errorInputMessages.configPathSupposedToBeFile.value;
export const CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE =
  errorInputMessages.configModuleCouldntResolve.value;
export const CONFIG_COULDNT_PRE_ZOD_MESSAGE =
  errorInputMessages.configCouldntPreZod.value;
export const CONFIG_MUST_BE_OBJECT_MESSAGE =
  errorInputMessages.configMustBeObject.value;

/* error input statuses */

/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_STRING_STATUS */
export const CONFIG_PATH_SUPPOSED_TO_BE_STRING_STATUS =
  errorInputStatuses.configPathSupposedToBeString.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_STATUS */
export const CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_STATUS =
  errorInputStatuses.configPathSupposedToBeDotJs.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS */
export const CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS =
  errorInputStatuses.configPathSupposedToBeAbsolute.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#NO_CONFIG_FILE_FOUND_STATUS */
export const NO_CONFIG_FILE_FOUND_STATUS =
  errorInputStatuses.noConfigFileFound.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_FILE_STATUS */
export const CONFIG_PATH_SUPPOSED_TO_BE_FILE_STATUS =
  errorInputStatuses.configPathSupposedToBeFile.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CONFIG_MODULE_COULDNT_RESOLVE_STATUS */
export const CONFIG_MODULE_COULDNT_RESOLVE_STATUS =
  errorInputStatuses.configModuleCouldntResolve.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CONFIG_COULDNT_PRE_ZOD_STATUS */
export const CONFIG_COULDNT_PRE_ZOD_STATUS =
  errorInputStatuses.configCouldntPreZod.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#CONFIG_MUST_BE_OBJECT_STATUS */
export const CONFIG_MUST_BE_OBJECT_STATUS =
  errorInputStatuses.configMustBeObject.value;

/* error config messages */

export const LIBRARIES_COULDNT_ZOD_MESSAGE =
  errorConfigMessages.librariesCouldntZod.value;
export const LIBRARIES_SHOULD_BE_RECORD_MESSAGE =
  errorConfigMessages.librariesShouldBeRecord.value;
export const LIBRARIES_MUST_NOT_BE_EMPTY_MESSAGE =
  errorConfigMessages.librariesMustNotBeEmpty.value;
export const LIBRARIES_MUST_SUBKEY_MESSAGE =
  errorConfigMessages.librariesMustSubkey.value;
export const LIBRARIES_RECORD_MUST_BE_RECORDS_MESSAGE =
  errorConfigMessages.librariesRecordMustBeRecords.value;
export const LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_MESSAGE =
  errorConfigMessages.librariesRecordsMustNotBeEmpty.value;
export const LIBRARIES_MUST_KEY_MESSAGE =
  errorConfigMessages.librariesMustKey.value;
export const LIBRARIES_VALUES_MUST_BE_STRINGS_MESSAGE =
  errorConfigMessages.librariesValuesMustBeStrings.value;
export const LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_MESSAGE =
  errorConfigMessages.librariesValuesCannotBeEmptyTrimmed.value;

/* error config statuses */

/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_COULDNT_ZOD_STATUS */
export const LIBRARIES_COULDNT_ZOD_STATUS =
  errorConfigStatuses.librariesCouldntZod.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_SHOULD_BE_RECORD_STATUS */
export const LIBRARIES_SHOULD_BE_RECORD_STATUS =
  errorConfigStatuses.librariesShouldBeRecord.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_NOT_BE_EMPTY_STATUS */
export const LIBRARIES_MUST_NOT_BE_EMPTY_STATUS =
  errorConfigStatuses.librariesMustNotBeEmpty.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_SUBKEY_STATUS */
export const LIBRARIES_MUST_SUBKEY_STATUS =
  errorConfigStatuses.librariesMustSubkey.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_RECORD_MUST_BE_RECORDS_STATUS */
export const LIBRARIES_RECORD_MUST_BE_RECORDS_STATUS =
  errorConfigStatuses.librariesRecordMustBeRecords.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_STATUS */
export const LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_STATUS =
  errorConfigStatuses.librariesRecordsMustNotBeEmpty.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_KEY_STATUS */
export const LIBRARIES_MUST_KEY_STATUS =
  errorConfigStatuses.librariesMustKey.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_VALUES_MUST_BE_STRINGS_STATUS */
export const LIBRARIES_VALUES_MUST_BE_STRINGS_STATUS =
  errorConfigStatuses.librariesValuesMustBeStrings.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_STATUS */
export const LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_STATUS =
  errorConfigStatuses.librariesValuesCannotBeEmptyTrimmed.value;

/* error config statuses dynamic */

export const MISPLACED_LIBRARY_VARIATION =
  errorConfigStatusesDynamic.MISPLACED_LIBRARY_VARIATION.value;

/* miscellaneous */

export const DOT_JS = miscellaneous.dotJs.value;

/* strings */

/**
 * $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT
 * @public
 */
export const $COMMENT = strings._COMMENT.value;
/**
 * $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR
 * @public
 */
export const SUBKEY_SEPARATOR = strings.subkeySeparator.value;
/**
 * $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME
 * @public
 */
export const DEFAULT_CONFIG_FILE_NAME = strings.defaultConfigFileName.value;
/**
 * $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME
 * @public
 */
export const PACKAGE_JSON_FILE_NAME = strings.packageJsonFileName.value;

/* string identifiers */

export const $COMMENT_IDENTIFIER = stringIdentifiers._COMMENT.value;
export const SUBKEY_SEPARATOR_IDENTIFIER =
  stringIdentifiers.subkeySeparator.value;
export const DEFAULT_CONFIG_FILE_NAME_IDENTIFIER =
  stringIdentifiers.defaultConfigFileName.value;
export const PACKAGE_JSON_FILE_NAME_IDENTIFIER =
  stringIdentifiers.packageJsonFileName.value;

/* regex identifiers */

export const CONFIG_DATA_KEY_REGEX_IDENTIFIER =
  regexIdentifiers.configDataKeyRegex.value;
export const CONFIG_DATA_SUBKEY_REGEX_IDENTIFIER =
  regexIdentifiers.configDataSubkeyRegex.value;
export const FLATTENED_CONFIG_DATA_KEY_LOCAL_REGEX_IDENTIFIER =
  regexIdentifiers.flattenedConfigDataKeyLocalRegex.value;
export const FLATTENED_CONFIG_DATA_KEY_GLOBAL_REGEX_IDENTIFIER =
  regexIdentifiers.flattenedConfigDataKeyGlobalRegex.value;
export const FLATTENED_CONFIG_DATA_PLACEHOLDER_LOCAL_REGEX_IDENTIFIER =
  regexIdentifiers.flattenedConfigDataPlaceholderLocalRegex.value;
export const FLATTENED_CONFIG_DATA_PLACEHOLDER_GLOBAL_REGEX_IDENTIFIER =
  regexIdentifiers.flattenedConfigDataPlaceholderGlobalRegex.value;

/* function identifiers */

export const RESOLVE_CONFIG_READONLY_IDENTIFIER =
  functionIdentifiers.resolveConfigReadonly.value;

/* argument identifiers */

export const CONFIG_PATH_IDENTIFIER = argumentIdentifiers.configPath.value;

/* property identifiers */

export const LIBRARIES_IDENTIFIER = propertyIdentifiers.libraries.value;
export const SAME_REFERENCE_IDENTIFIER =
  propertyIdentifiers.sameReference.value;
