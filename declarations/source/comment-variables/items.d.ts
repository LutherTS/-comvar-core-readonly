export declare const CONFIG_PATH_SUPPOSED_TO_BE_STRING_MESSAGE: "`configPath` is supposed to be a string.";
export declare const CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_MESSAGE: "`configPath` is supposed to be strictly JavaScript (`.js` only).";
export declare const CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_MESSAGE: "`configPath` is supposed to be absolute.";
export declare const NO_CONFIG_FILE_FOUND_MESSAGE: "No config file found for Comment Variables.";
export declare const CONFIG_PATH_SUPPOSED_TO_BE_FILE_MESSAGE: "`configPath` is supposed to be a file.";
export declare const CONFIG_MODULE_COULDNT_RESOLVE_MESSAGE: "Config module could not get resolved. (Most probably due to fatal syntax.)";
export declare const CONFIG_COULDNT_PRE_ZOD_MESSAGE: "The config could not pass pre-validation from zod.";
export declare const CONFIG_MUST_BE_OBJECT_MESSAGE: "Invalid config format. The config must only be default-exported as an object.";
export declare const CONFIG_PATH_SUPPOSED_TO_BE_STRING_STATUS: "CONFIG_PATH_NOT_STRING";
export declare const CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_STATUS: "CONFIG_PATH_NOT_DOT_JS";
export declare const CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS: "CONFIG_PATH_NOT_ABSOLUTE";
export declare const NO_CONFIG_FILE_FOUND_STATUS: "CONFIG_FILE_NOT_FOUND";
export declare const CONFIG_PATH_SUPPOSED_TO_BE_FILE_STATUS: "CONFIG_PATH_NOT_FILE";
export declare const CONFIG_MODULE_COULDNT_RESOLVE_STATUS: "CONFIG_MODULE_NOT_RESOLVED";
export declare const CONFIG_COULDNT_PRE_ZOD_STATUS: "CONFIG_PRE_INVALID";
export declare const CONFIG_MUST_BE_OBJECT_STATUS: "CONFIG_NOT_OBJECT";
export declare const LIBRARIES_COULDNT_ZOD_MESSAGE: "The config's `libraries` key's value could not pass validation from zod.";
export declare const LIBRARIES_SHOULD_BE_RECORD_MESSAGE: "The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).";
export declare const LIBRARIES_MUST_NOT_BE_EMPTY_MESSAGE: "The config `libraries` key's record must not be empty.";
export declare const LIBRARIES_MUST_SUB_KEY_MESSAGE: "The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data.";
export declare const LIBRARIES_RECORD_MUST_BE_RECORDS_MESSAGE: "The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values).";
export declare const LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_MESSAGE: "The config `libraries` key's record's records must not be empty.";
export declare const LIBRARIES_MUST_KEY_MESSAGE: "The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data.";
export declare const LIBRARIES_VALUES_MUST_BE_STRINGS_MESSAGE: "The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with).";
export declare const LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_MESSAGE: "The config `libraries` key's record's records' values cannot be empty trimmed.";
export declare const LIBRARIES_COULDNT_ZOD_STATUS: "LIBRARIES_INVALID";
export declare const LIBRARIES_SHOULD_BE_RECORD_STATUS: "LIBRARIES_NOT_RECORD";
export declare const LIBRARIES_MUST_NOT_BE_EMPTY_STATUS: "LIBRARIES_EMPTY";
export declare const LIBRARIES_MUST_SUB_KEY_STATUS: "LIBRARIES_NOT_SUBKEY_CONFORM";
export declare const LIBRARIES_RECORD_MUST_BE_RECORDS_STATUS: "LIBRARIES_RECORD_NOT_RECORDS";
export declare const LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_STATUS: "LIBRARIES_RECORDS_EMPTY";
export declare const LIBRARIES_MUST_KEY_STATUS: "LIBRARIES_NOT_KEY_CONFORM";
export declare const LIBRARIES_VALUES_MUST_BE_STRINGS_STATUS: "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
export declare const LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_STATUS: "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED";
export declare const MISPLACED_LIBRARY_VARIATION: "MISPLACED_LIBRARY_VARIATION";
export declare const DOT_JS: ".js";
/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#_COMMENT
 */
export declare const $COMMENT: "$COMMENT";
/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#SUBKEY_SEPARATOR
 */
export declare const SUBKEY_SEPARATOR: "#";
/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#DEFAULT_CONFIG_FILE_NAME
 */
export declare const DEFAULT_CONFIG_FILE_NAME: "comments.config.js";
/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#PACKAGE_JSON_FILE_NAME
 */
export declare const PACKAGE_JSON_FILE_NAME: "package.json";
export declare const $COMMENT_IDENTIFIER: "$COMMENT";
export declare const SUBKEY_SEPARATOR_IDENTIFIER: "SUBKEY_SEPARATOR";
export declare const DEFAULT_CONFIG_FILE_NAME_IDENTIFIER: "DEFAULT_CONFIG_FILE_NAME";
export declare const PACKAGE_JSON_FILE_NAME_IDENTIFIER: "PACKAGE_JSON_FILE_NAME";
export declare const CONFIG_DATA_KEY_REGEX_IDENTIFIER: "configDataKeyRegex";
export declare const CONFIG_DATA_SUBKEY_REGEX_IDENTIFIER: "configDataSubkeyRegex";
export declare const FLATTENED_CONFIG_DATA_KEY_LOCAL_REGEX_IDENTIFIER: "flattenedConfigDataKeyLocalRegex";
export declare const FLATTENED_CONFIG_DATA_KEY_GLOBAL_REGEX_IDENTIFIER: "flattenedConfigDataKeyGlobalRegex";
export declare const FLATTENED_CONFIG_DATA_PLACEHOLDER_LOCAL_REGEX_IDENTIFIER: "flattenedConfigDataPlaceholderLocalRegex";
export declare const FLATTENED_CONFIG_DATA_PLACEHOLDER_GLOBAL_REGEX_IDENTIFIER: "flattenedConfigDataPlaceholderGlobalRegex";
export declare const RESOLVE_CONFIG_READONLY_IDENTIFIER: "resolveConfigReadonly";
export declare const CONFIG_PATH_IDENTIFIER: "configPath";
export declare const LIBRARIES_IDENTIFIER: "libraries";
export declare const SAME_REFERENCE_IDENTIFIER: "sameReference";
