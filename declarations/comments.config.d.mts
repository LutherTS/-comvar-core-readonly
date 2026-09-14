export declare const resolvedConfigData: {
    readonly en: {
        readonly tsDoc: {
            readonly src: {
                readonly comvar: {
                    readonly items: {
                        readonly CONFIG_PATH_SUPPOSED_TO_BE_STRING_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_STRING_STATUS";
                            readonly value: "\"`configPath` is supposed to be a string.\"";
                        };
                        readonly CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_STATUS";
                            readonly value: "\"`configPath` is supposed to be strictly JavaScript (`.js` only).\"";
                        };
                        readonly CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS";
                            readonly value: "\"`configPath` is supposed to be absolute.\"";
                        };
                        readonly NO_CONFIG_FILE_FOUND_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#NO_CONFIG_FILE_FOUND_STATUS";
                            readonly value: "\"No config file found for Comment Variables.\"";
                        };
                        readonly CONFIG_PATH_SUPPOSED_TO_BE_FILE_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_FILE_STATUS";
                            readonly value: "\"`configPath` is supposed to be a file.\"";
                        };
                        readonly CONFIG_MODULE_COULDNT_RESOLVE_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_MODULE_COULDNT_RESOLVE_STATUS";
                            readonly value: "\"Config module could not get resolved. (Most probably due to fatal syntax.)\"";
                        };
                        readonly CONFIG_COULDNT_PRE_ZOD_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_COULDNT_PRE_ZOD_STATUS";
                            readonly value: "\"The config could not pass pre-validation from zod.\"";
                        };
                        readonly CONFIG_MUST_BE_OBJECT_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_MUST_BE_OBJECT_STATUS";
                            readonly value: "\"Invalid config format. The config must only be default-exported as an object.\"";
                        };
                        readonly LIBRARIES_COULDNT_ZOD_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_COULDNT_ZOD_STATUS";
                            readonly value: "\"The config's `libraries` key's value could not pass validation from zod.\"";
                        };
                        readonly LIBRARIES_SHOULD_BE_RECORD_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_SHOULD_BE_RECORD_STATUS";
                            readonly value: "\"The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).\"";
                        };
                        readonly LIBRARIES_MUST_NOT_BE_EMPTY_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_NOT_BE_EMPTY_STATUS";
                            readonly value: "\"The config `libraries` key's record must not be empty.\"";
                        };
                        readonly LIBRARIES_MUST_SUB_KEY_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_SUB_KEY_STATUS";
                            readonly value: "\"The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data.\"";
                        };
                        readonly LIBRARIES_RECORD_MUST_BE_RECORDS_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_RECORD_MUST_BE_RECORDS_STATUS";
                            readonly value: "\"The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values).\"";
                        };
                        readonly LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_STATUS";
                            readonly value: "\"The config `libraries` key's record's records must not be empty.\"";
                        };
                        readonly LIBRARIES_MUST_KEY_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_KEY_STATUS";
                            readonly value: "\"The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data.\"";
                        };
                        readonly LIBRARIES_VALUES_MUST_BE_STRINGS_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_VALUES_MUST_BE_STRINGS_STATUS";
                            readonly value: "\"The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with).\"";
                        };
                        readonly LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_STATUS: {
                            readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_STATUS";
                            readonly value: "\"The config `libraries` key's record's records' values cannot be empty trimmed.\"";
                        };
                        readonly public: {
                            readonly _COMMENT: {
                                readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT";
                                readonly value: "The absolute prefix for every single Comment Variables placeholder.";
                            };
                            readonly SUBKEY_SEPARATOR: {
                                readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR";
                                readonly value: "The singular character that separates segments (or subkeys) in Comment Variables keys and placeholders.";
                            };
                            readonly DEFAULT_CONFIG_FILE_NAME: {
                                readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME";
                                readonly value: "The default file name considered at the project's root directory for the Comment Variables config.";
                            };
                            readonly PACKAGE_JSON_FILE_NAME: {
                                readonly key: "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME";
                                readonly value: "Useful to watch in order to refresh the Comment Variables config for `libraries` every time the project's `package.json` is updated (but not when it's created or deleted).";
                            };
                        };
                    };
                };
                readonly consts: {
                    readonly errors: {
                        readonly input: {
                            readonly messages: {
                                readonly configPathSupposedToBeString: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBESTRING";
                                    readonly value: "`configPath` is supposed to be a string.";
                                };
                                readonly configPathSupposedToBeDotJs: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEDOTJS";
                                    readonly value: "`configPath` is supposed to be strictly JavaScript (`.js` only).";
                                };
                                readonly configPathSupposedToBeAbsolute: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEABSOLUTE";
                                    readonly value: "`configPath` is supposed to be absolute.";
                                };
                                readonly noConfigFileFound: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#NOCONFIGFILEFOUND";
                                    readonly value: "No config file found for Comment Variables.";
                                };
                                readonly configPathSupposedToBeFile: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEFILE";
                                    readonly value: "`configPath` is supposed to be a file.";
                                };
                                readonly configModuleCouldntResolve: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGMODULECOULDNTRESOLVE";
                                    readonly value: "Config module could not get resolved. (Most probably due to fatal syntax.)";
                                };
                                readonly configCouldntPreZod: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGCOULDNTPREZOD";
                                    readonly value: "The config could not pass pre-validation from zod.";
                                };
                                readonly configMustBeObject: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGMUSTBEOBJECT";
                                    readonly value: "Invalid config format. The config must only be default-exported as an object.";
                                };
                            };
                            readonly statuses: {
                                readonly CONFIGPATH_NOT_STRING: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_STRING";
                                    readonly value: "\"`configPath` is supposed to be a string.\"";
                                };
                                readonly CONFIGPATH_NOT_DOT_JS: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_DOT_JS";
                                    readonly value: "\"`configPath` is supposed to be strictly JavaScript (`.js` only).\"";
                                };
                                readonly CONFIGPATH_NOT_ABSOLUTE: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_ABSOLUTE";
                                    readonly value: "\"`configPath` is supposed to be absolute.\"";
                                };
                                readonly CONFIG_FILE_NOT_FOUND: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_FILE_NOT_FOUND";
                                    readonly value: "\"No config file found for Comment Variables.\"";
                                };
                                readonly CONFIGPATH_NOT_FILE: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_FILE";
                                    readonly value: "\"`configPath` is supposed to be a file.\"";
                                };
                                readonly CONFIG_MODULE_NOT_RESOLVED: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_MODULE_NOT_RESOLVED";
                                    readonly value: "\"Config module could not get resolved. (Most probably due to fatal syntax.)\"";
                                };
                                readonly CONFIG_PRE_INVALID: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_PRE_INVALID";
                                    readonly value: "\"The config could not pass pre-validation from zod.\"";
                                };
                                readonly CONFIG_NOT_OBJECT: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_NOT_OBJECT";
                                    readonly value: "\"Invalid config format. The config must only be default-exported as an object.\"";
                                };
                            };
                        };
                        readonly config: {
                            readonly messages: {
                                readonly librariesCouldntZod: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESCOULDNTZOD";
                                    readonly value: "The config's `libraries` key's value could not pass validation from zod.";
                                };
                                readonly librariesShouldBeRecord: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESSHOULDBERECORD";
                                    readonly value: "The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).";
                                };
                                readonly librariesMustNotBeEmpty: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTNOTBEEMPTY";
                                    readonly value: "The config `libraries` key's record must not be empty.";
                                };
                                readonly librariesMustSubKey: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTSUBKEY";
                                    readonly value: "The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data.";
                                };
                                readonly librariesRecordMustBeRecords: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDMUSTBERECORDS";
                                    readonly value: "The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values).";
                                };
                                readonly librariesRecordsMustNotBeEmpty: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDSMUSTNOTBEEMPTY";
                                    readonly value: "The config `libraries` key's record's records must not be empty.";
                                };
                                readonly librariesMustKey: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTKEY";
                                    readonly value: "The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data.";
                                };
                                readonly librariesValuesMustBeStrings: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESMUSTBESTRINGS";
                                    readonly value: "The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with).";
                                };
                                readonly librariesValuesCannotBeEmptyTrimmed: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED";
                                    readonly value: "The config `libraries` key's record's records' values cannot be empty trimmed.";
                                };
                            };
                            readonly statuses: {
                                readonly LIBRARIES_INVALID: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_INVALID";
                                    readonly value: "\"The config's `libraries` key's value could not pass validation from zod.\"";
                                };
                                readonly LIBRARIES_NOT_RECORD: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_NOT_RECORD";
                                    readonly value: "\"The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).\"";
                                };
                                readonly LIBRARIES_EMPTY: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_EMPTY";
                                    readonly value: "\"The config `libraries` key's record must not be empty.\"";
                                };
                                readonly LIBRARIES_NOT_SUBKEY_CONFORM: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_NOT_SUBKEY_CONFORM";
                                    readonly value: "\"The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data.\"";
                                };
                                readonly LIBRARIES_RECORD_NOT_RECORDS: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORD_NOT_RECORDS";
                                    readonly value: "\"The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values).\"";
                                };
                                readonly LIBRARIES_RECORDS_EMPTY: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORDS_EMPTY";
                                    readonly value: "\"The config `libraries` key's record's records must not be empty.\"";
                                };
                                readonly LIBRARIES_NOT_KEY_CONFORM: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_NOT_KEY_CONFORM";
                                    readonly value: "\"The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data.\"";
                                };
                                readonly LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
                                    readonly value: "\"The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with).\"";
                                };
                                readonly LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED";
                                    readonly value: "\"The config `libraries` key's record's records' values cannot be empty trimmed.\"";
                                };
                            };
                        };
                    };
                };
                readonly lib: {
                    readonly consts: {
                        readonly public: {};
                        readonly regexes: {
                            readonly public: {
                                readonly configDataKey: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY";
                                    readonly value: "Ensures config `data` keys should only include lowercase letters (`Ll`), uppercase letters (`Lu`), other letters (`Lo`), dash punctuation (`Pd`), connector punctuation (`Pc`), numbers (`N`), and whitespaces (`s`).";
                                };
                                readonly configDataSubkey: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY";
                                    readonly value: "Same as `configDataKeyRegex` but without lowercase letters (`Ll`) replaced by uppercase letters (`Lu`), and without dash punctuation (`Pd`), connector punctuation (`Pc`), and whitespaces (`s`) replaced by underscores (`_`).";
                                };
                                readonly flattenedConfigDataKeyLocal: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL";
                                    readonly value: "Same as `configDataSubkeyRegex` but with the `#` character that links each subkey together, ensuring the string is made of at least two subkeys since the first variant subkey is mandatory, while ensuring that the `#` character does not end the string. Also captures both the subkey prefix and the rest of the flattened key.";
                                };
                                readonly flattenedConfigDataKeyGlobal: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL";
                                    readonly value: "Same as `flattenedConfigDataKeyLocalRegex` but globally, while removing the starting `^` and the ending `$`.";
                                };
                                readonly flattenedConfigDataPlaceholderLocal: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL";
                                    readonly value: "Same as `flattenedConfigDataKeyLocalRegex` but taking the prefix `$COMMENT` and its `#` into consideration, with a single capture group for the entire flattened key.";
                                };
                                readonly flattenedConfigDataPlaceholderGlobal: {
                                    readonly key: "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL";
                                    readonly value: "Same as `flattenedConfigDataPlaceholderLocalRegex` but globally, while removing the starting `^` and the ending `$`.";
                                };
                            };
                        };
                    };
                    readonly defs: {
                        readonly utils: {
                            readonly public: {
                                readonly resolveConfigReadonly: {
                                    readonly key: "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY";
                                    readonly value: "Initially verifies, validates and resolves the config path to retrieve the config and provide its `libraries` key data.";
                                };
                            };
                        };
                    };
                    readonly params: {
                        readonly utils: {
                            readonly public: {
                                readonly configPath: {
                                    readonly key: "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH";
                                    readonly value: "The absolute path of the config regardless of the manner through which it is provided. That being said, Comment Variables now requires a default `comments.config.js` at the project's root directory for both its `@comvar/cli` and its extensions for VS Code.";
                                };
                            };
                        };
                    };
                    readonly returns: {
                        readonly utils: {
                            readonly public: {
                                readonly resolveConfigReadonly: {
                                    readonly key: "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY";
                                    readonly value: "The config and its `libraries` data, or lack thereof for the latter via `null`, inside a `{success: true}` object, at its `config` and `libraries` keys respectively, along with the flattened, non-null `libraryVariationKeys_libraryVariationValues` data for easier consumption. Also includes the `code` and the ESLint `SourceCode` of the config file, along with its lists of imported JSON files to be watched for changes. In case of an error, a `{success: false}` object is returned instead so that errors can be reused adequately on the CLI and in the extensions for VS Code.";
                                };
                            };
                        };
                    };
                };
                readonly tests: {
                    readonly defs: {
                        readonly utils: {
                            readonly assertFailureWithMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTFAILUREWITHMESSAGE";
                                readonly value: "Asserts that `resolveConfigReadonly` fails when it should, with only the message of the error specified since its status inferred.";
                            };
                            readonly assertErrorWithMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTERRORWITHMESSAGE";
                                readonly value: "Asserts that `resolveConfigReadonly` fails when it should, with only the message of the error specified since its status inferred. Here, the error message is prefixed with `\"ERROR. \"` to specify a leading user-facing error.";
                            };
                            readonly assertFailureWithStatus: {
                                readonly key: "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTFAILUREWITHSTATUS";
                                readonly value: "Asserts that `resolveConfigReadonly` fails when it should, with only the status of the error specified since the message is dynamic.";
                            };
                        };
                    };
                    readonly params: {
                        readonly utils: {
                            readonly resolveConfigReadonlyResults: {
                                readonly key: "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#RESOLVECONFIGREADONLYRESULTS";
                                readonly value: "The results of the `resolveConfigReadonly` instance called in the test, whose success or failure is evaluated via its `success` key's boolean value.";
                            };
                            readonly expectedMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#EXPECTEDMESSAGE";
                                readonly value: "The expected message of the error that should be encountered during failure, from which the status can be inferred.";
                            };
                            readonly expectedStatus: {
                                readonly key: "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#EXPECTEDSTATUS";
                                readonly value: "The expected status of the error that should be encountered during failure.";
                            };
                        };
                    };
                    readonly returns: {
                        readonly utils: {
                            readonly assertFailureWithMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTFAILUREWITHMESSAGE";
                                readonly value: "Void.";
                            };
                            readonly assertErrorWithMessage: {
                                readonly key: "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTERRORWITHMESSAGE";
                                readonly value: "Void.";
                            };
                            readonly assertFailureWithStatus: {
                                readonly key: "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTFAILUREWITHSTATUS";
                                readonly value: "Void.";
                            };
                        };
                    };
                };
            };
        };
        readonly composedVariablesExclusives: {
            readonly words: {};
            readonly phrases: {};
            readonly runtimeVariables: {
                readonly errors: {
                    readonly input: {
                        readonly messages: {
                            readonly configPathSupposedToBeString: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBESTRING";
                                readonly value: "`configPath` is supposed to be a string.";
                            };
                            readonly configPathSupposedToBeDotJs: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEDOTJS";
                                readonly value: "`configPath` is supposed to be strictly JavaScript (`.js` only).";
                            };
                            readonly configPathSupposedToBeAbsolute: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEABSOLUTE";
                                readonly value: "`configPath` is supposed to be absolute.";
                            };
                            readonly noConfigFileFound: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#NOCONFIGFILEFOUND";
                                readonly value: "No config file found for Comment Variables.";
                            };
                            readonly configPathSupposedToBeFile: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEFILE";
                                readonly value: "`configPath` is supposed to be a file.";
                            };
                            readonly configModuleCouldntResolve: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGMODULECOULDNTRESOLVE";
                                readonly value: "Config module could not get resolved. (Most probably due to fatal syntax.)";
                            };
                            readonly configCouldntPreZod: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGCOULDNTPREZOD";
                                readonly value: "The config could not pass pre-validation from zod.";
                            };
                            readonly configMustBeObject: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGMUSTBEOBJECT";
                                readonly value: "Invalid config format. The config must only be default-exported as an object.";
                            };
                        };
                        readonly statuses: {
                            readonly configPathSupposedToBeString: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING";
                                readonly value: "CONFIG_PATH_NOT_STRING";
                            };
                            readonly configPathSupposedToBeDotJs: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS";
                                readonly value: "CONFIG_PATH_NOT_DOT_JS";
                            };
                            readonly configPathSupposedToBeAbsolute: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE";
                                readonly value: "CONFIG_PATH_NOT_ABSOLUTE";
                            };
                            readonly noConfigFileFound: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND";
                                readonly value: "CONFIG_FILE_NOT_FOUND";
                            };
                            readonly configPathSupposedToBeFile: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE";
                                readonly value: "CONFIG_PATH_NOT_FILE";
                            };
                            readonly configModuleCouldntResolve: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE";
                                readonly value: "CONFIG_MODULE_NOT_RESOLVED";
                            };
                            readonly configCouldntPreZod: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD";
                                readonly value: "CONFIG_PRE_INVALID";
                            };
                            readonly configMustBeObject: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT";
                                readonly value: "CONFIG_NOT_OBJECT";
                            };
                        };
                    };
                    readonly config: {
                        readonly messages: {
                            readonly librariesCouldntZod: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESCOULDNTZOD";
                                readonly value: "The config's `libraries` key's value could not pass validation from zod.";
                            };
                            readonly librariesShouldBeRecord: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESSHOULDBERECORD";
                                readonly value: "The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).";
                            };
                            readonly librariesMustNotBeEmpty: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTNOTBEEMPTY";
                                readonly value: "The config `libraries` key's record must not be empty.";
                            };
                            readonly librariesMustSubKey: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTSUBKEY";
                                readonly value: "The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data.";
                            };
                            readonly librariesRecordMustBeRecords: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDMUSTBERECORDS";
                                readonly value: "The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values).";
                            };
                            readonly librariesRecordsMustNotBeEmpty: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDSMUSTNOTBEEMPTY";
                                readonly value: "The config `libraries` key's record's records must not be empty.";
                            };
                            readonly librariesMustKey: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTKEY";
                                readonly value: "The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data.";
                            };
                            readonly librariesValuesMustBeStrings: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESMUSTBESTRINGS";
                                readonly value: "The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with).";
                            };
                            readonly librariesValuesCannotBeEmptyTrimmed: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED";
                                readonly value: "The config `libraries` key's record's records' values cannot be empty trimmed.";
                            };
                        };
                        readonly statuses: {
                            readonly librariesCouldntZod: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD";
                                readonly value: "LIBRARIES_INVALID";
                            };
                            readonly librariesShouldBeRecord: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD";
                                readonly value: "LIBRARIES_NOT_RECORD";
                            };
                            readonly librariesMustNotBeEmpty: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY";
                                readonly value: "LIBRARIES_EMPTY";
                            };
                            readonly librariesMustSubKey: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY";
                                readonly value: "LIBRARIES_NOT_SUBKEY_CONFORM";
                            };
                            readonly librariesRecordMustBeRecords: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS";
                                readonly value: "LIBRARIES_RECORD_NOT_RECORDS";
                            };
                            readonly librariesRecordsMustNotBeEmpty: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY";
                                readonly value: "LIBRARIES_RECORDS_EMPTY";
                            };
                            readonly librariesMustKey: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY";
                                readonly value: "LIBRARIES_NOT_KEY_CONFORM";
                            };
                            readonly librariesValuesMustBeStrings: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS";
                                readonly value: "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
                            };
                            readonly librariesValuesCannotBeEmptyTrimmed: {
                                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED";
                                readonly value: "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED";
                            };
                            readonly dynamic: {
                                readonly MISPLACED_LIBRARY_VARIATION: {
                                    readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION";
                                    readonly value: "MISPLACED_LIBRARY_VARIATION";
                                };
                            };
                        };
                    };
                };
                readonly miscellaneous: {
                    readonly dotJs: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#DOTJS";
                        readonly value: ".js";
                    };
                };
                readonly strings: {
                    readonly _COMMENT: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#_COMMENT";
                        readonly value: "$COMMENT";
                    };
                    readonly subkeySeparator: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#SUBKEYSEPARATOR";
                        readonly value: "#";
                    };
                    readonly defaultConfigFileName: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#DEFAULTCONFIGFILENAME";
                        readonly value: "comments.config.js";
                    };
                    readonly packageJsonFileName: {
                        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#PACKAGEJSONFILENAME";
                        readonly value: "package.json";
                    };
                };
                readonly identifiers: {
                    readonly strings: {
                        readonly _COMMENT: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#_COMMENT";
                            readonly value: "$COMMENT";
                        };
                        readonly subkeySeparator: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR";
                            readonly value: "SUBKEY_SEPARATOR";
                        };
                        readonly defaultConfigFileName: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME";
                            readonly value: "DEFAULT_CONFIG_FILE_NAME";
                        };
                        readonly packageJsonFileName: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME";
                            readonly value: "PACKAGE_JSON_FILE_NAME";
                        };
                    };
                    readonly regexes: {
                        readonly configDataKeyRegex: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX";
                            readonly value: "configDataKeyRegex";
                        };
                        readonly configDataSubkeyRegex: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX";
                            readonly value: "configDataSubkeyRegex";
                        };
                        readonly flattenedConfigDataKeyLocalRegex: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX";
                            readonly value: "flattenedConfigDataKeyLocalRegex";
                        };
                        readonly flattenedConfigDataKeyGlobalRegex: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX";
                            readonly value: "flattenedConfigDataKeyGlobalRegex";
                        };
                        readonly flattenedConfigDataPlaceholderLocalRegex: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX";
                            readonly value: "flattenedConfigDataPlaceholderLocalRegex";
                        };
                        readonly flattenedConfigDataPlaceholderGlobalRegex: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX";
                            readonly value: "flattenedConfigDataPlaceholderGlobalRegex";
                        };
                    };
                    readonly functions: {
                        readonly resolveConfigReadonly: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY";
                            readonly value: "resolveConfigReadonly";
                        };
                    };
                    readonly arguments: {
                        readonly configPath: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#ARGUMENTS#CONFIGPATH";
                            readonly value: "configPath";
                        };
                    };
                    readonly properties: {
                        readonly libraries: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#LIBRARIES";
                            readonly value: "libraries";
                        };
                        readonly sameReference: {
                            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#SAMEREFERENCE";
                            readonly value: "sameReference";
                        };
                    };
                };
            };
            readonly couldntPreZod: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#COULDNTPREZOD";
                readonly value: "could not pass pre-validation from zod";
            };
            readonly couldntZod: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#COULDNTZOD";
                readonly value: "could not pass validation from zod";
            };
            readonly _theConfig: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_THECONFIG";
                readonly value: "The config";
            };
            readonly keyValue: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#KEYVALUE";
                readonly value: "key's value";
            };
            readonly ifProvided: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#IFPROVIDED";
                readonly value: "if provided";
            };
            readonly shouldOnlyBe: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDONLYBE";
                readonly value: "should only be";
            };
            readonly mustOnlyBe: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTONLYBE";
                readonly value: "must only be";
            };
            readonly _asserts: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_ASSERTS";
                readonly value: "Asserts";
            };
            readonly whenItShould: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#WHENITSHOULD";
                readonly value: "when it should";
            };
            readonly thatShouldFailure: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#THATSHOULDFAILURE";
                readonly value: "that should be encountered during failure";
            };
            readonly _void: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#_VOID";
                readonly value: "Void";
            };
        };
        readonly sharedVariables: {
            readonly words: {};
            readonly phrases: {
                readonly commentVariables: {
                    readonly key: "EN#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES";
                    readonly value: "Comment Variables";
                };
            };
            readonly wordsAndPhrases: {
                readonly public: {
                    readonly words: {};
                    readonly phrases: {
                        readonly commentVariables: {
                            readonly key: "EN#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES";
                            readonly value: "Comment Variables";
                        };
                    };
                };
            };
            readonly public: {
                readonly errors: {
                    readonly input: {
                        readonly statuses: {
                            readonly configPathSupposedToBeString: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING";
                                readonly value: "CONFIG_PATH_NOT_STRING";
                            };
                            readonly configPathSupposedToBeDotJs: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS";
                                readonly value: "CONFIG_PATH_NOT_DOT_JS";
                            };
                            readonly configPathSupposedToBeAbsolute: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE";
                                readonly value: "CONFIG_PATH_NOT_ABSOLUTE";
                            };
                            readonly noConfigFileFound: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND";
                                readonly value: "CONFIG_FILE_NOT_FOUND";
                            };
                            readonly configPathSupposedToBeFile: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE";
                                readonly value: "CONFIG_PATH_NOT_FILE";
                            };
                            readonly configModuleCouldntResolve: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE";
                                readonly value: "CONFIG_MODULE_NOT_RESOLVED";
                            };
                            readonly configCouldntPreZod: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD";
                                readonly value: "CONFIG_PRE_INVALID";
                            };
                            readonly configMustBeObject: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT";
                                readonly value: "CONFIG_NOT_OBJECT";
                            };
                        };
                    };
                    readonly config: {
                        readonly statuses: {
                            readonly librariesCouldntZod: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD";
                                readonly value: "LIBRARIES_INVALID";
                            };
                            readonly librariesShouldBeRecord: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD";
                                readonly value: "LIBRARIES_NOT_RECORD";
                            };
                            readonly librariesMustNotBeEmpty: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY";
                                readonly value: "LIBRARIES_EMPTY";
                            };
                            readonly librariesMustSubKey: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY";
                                readonly value: "LIBRARIES_NOT_SUBKEY_CONFORM";
                            };
                            readonly librariesRecordMustBeRecords: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS";
                                readonly value: "LIBRARIES_RECORD_NOT_RECORDS";
                            };
                            readonly librariesRecordsMustNotBeEmpty: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY";
                                readonly value: "LIBRARIES_RECORDS_EMPTY";
                            };
                            readonly librariesMustKey: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY";
                                readonly value: "LIBRARIES_NOT_KEY_CONFORM";
                            };
                            readonly librariesValuesMustBeStrings: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS";
                                readonly value: "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
                            };
                            readonly librariesValuesCannotBeEmptyTrimmed: {
                                readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED";
                                readonly value: "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED";
                            };
                            readonly dynamic: {
                                readonly MISPLACED_LIBRARY_VARIATION: {
                                    readonly key: "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION";
                                    readonly value: "MISPLACED_LIBRARY_VARIATION";
                                };
                            };
                        };
                    };
                };
                readonly strings: {
                    readonly _COMMENT: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT";
                        readonly value: "$COMMENT";
                    };
                    readonly subkeySeparator: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR";
                        readonly value: "#";
                    };
                    readonly defaultConfigFileName: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME";
                        readonly value: "comments.config.js";
                    };
                    readonly packageJsonFileName: {
                        readonly key: "EN#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME";
                        readonly value: "package.json";
                    };
                };
                readonly identifiers: {
                    readonly strings: {
                        readonly _COMMENT: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#_COMMENT";
                            readonly value: "$COMMENT";
                        };
                        readonly subkeySeparator: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR";
                            readonly value: "SUBKEY_SEPARATOR";
                        };
                        readonly defaultConfigFileName: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME";
                            readonly value: "DEFAULT_CONFIG_FILE_NAME";
                        };
                        readonly packageJsonFileName: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME";
                            readonly value: "PACKAGE_JSON_FILE_NAME";
                        };
                    };
                    readonly regexes: {
                        readonly configDataKeyRegex: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX";
                            readonly value: "configDataKeyRegex";
                        };
                        readonly configDataSubkeyRegex: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX";
                            readonly value: "configDataSubkeyRegex";
                        };
                        readonly flattenedConfigDataKeyLocalRegex: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX";
                            readonly value: "flattenedConfigDataKeyLocalRegex";
                        };
                        readonly flattenedConfigDataKeyGlobalRegex: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX";
                            readonly value: "flattenedConfigDataKeyGlobalRegex";
                        };
                        readonly flattenedConfigDataPlaceholderLocalRegex: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX";
                            readonly value: "flattenedConfigDataPlaceholderLocalRegex";
                        };
                        readonly flattenedConfigDataPlaceholderGlobalRegex: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX";
                            readonly value: "flattenedConfigDataPlaceholderGlobalRegex";
                        };
                    };
                    readonly functions: {
                        readonly resolveConfigReadonly: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY";
                            readonly value: "resolveConfigReadonly";
                        };
                    };
                    readonly arguments: {
                        readonly configPath: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CONFIGPATH";
                            readonly value: "configPath";
                        };
                    };
                    readonly properties: {
                        readonly libraries: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#LIBRARIES";
                            readonly value: "libraries";
                        };
                        readonly sameReference: {
                            readonly key: "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SAMEREFERENCE";
                            readonly value: "sameReference";
                        };
                    };
                };
            };
            readonly notRuntimeVariables: {
                readonly public: {};
            };
        };
    };
    readonly fr: {
        readonly tsDoc: {
            readonly src: {
                readonly comvar: {
                    readonly items: {
                        readonly public: {
                            readonly _COMMENT: {
                                readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT";
                                readonly value: "Le préfixe absolu de tout et chaque substitut Comment Variables.";
                            };
                            readonly SUBKEY_SEPARATOR: {
                                readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR";
                                readonly value: "Le caractère singulier qui sépare les segments (ou sous-clés) de clés et substituts Comment Variables.";
                            };
                            readonly DEFAULT_CONFIG_FILE_NAME: {
                                readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME";
                                readonly value: "Le nom de fichier considéré par défaut au dossier racine du projet pour la config de Comment Variables.";
                            };
                            readonly PACKAGE_JSON_FILE_NAME: {
                                readonly key: "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME";
                                readonly value: "Particulièrement utile à surveiller afin de rafraîchir la config Comment Variables pour ses `libraries` à chaque fois que le `package.json` du projet est mis à jour (ignorant créations et suppressions).";
                            };
                        };
                    };
                };
                readonly lib: {
                    readonly consts: {
                        readonly public: {};
                        readonly regexes: {
                            readonly public: {
                                readonly configDataKey: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY";
                                    readonly value: "S'assure que les clés `data` de la config ne doivent inclure que des lettres minuscules (`Ll`), lettres majuscules (`Lu`), d'autres lettres (`Lo`), de la ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`), des chiffres (`N`) et des caractères d'espacement (`s`).";
                                };
                                readonly configDataSubkey: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY";
                                    readonly value: "Pareil que `configDataKeyRegex` mais sans les lettres minuscules (`Ll`) remplacées par des lettres majuscules (`Lu`), et sans ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`) et caractères d'espacement (`s`) remplacés par des tirets bas (`_`).";
                                };
                                readonly flattenedConfigDataKeyLocal: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL";
                                    readonly value: "Pareil que `configDataSubkeyRegex` mais avec le caractère `#` qui connecte les sous-clés les unes aux autres, s'assurant que la chaîne de caractères comprenne au moins deux sous-clés puisque la première attribuée au variant est obligatoire, tout en s'assurant que le caractère `#` ne termine pas la chaîne de caractères. Capture aussi tant la sous-clé préfixe que le reste de la clé aplatie.";
                                };
                                readonly flattenedConfigDataKeyGlobal: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL";
                                    readonly value: "Pareil que `flattenedConfigDataKeyLocalRegex` mais global, tout en enlevant le `^` du début et le `$` de la fin.";
                                };
                                readonly flattenedConfigDataPlaceholderLocal: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL";
                                    readonly value: "Pareil que `flattenedConfigDataKeyLocalRegex` mais prenant en compte le préfixe `$COMMENT` et son caractère `#`, avec un groupe de capture unique pour la clé aplatie tout entière.";
                                };
                                readonly flattenedConfigDataPlaceholderGlobal: {
                                    readonly key: "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL";
                                    readonly value: "Pareil que `flattenedConfigDataPlaceholderLocalRegex` mais global, tout en enlevant le `^` du début et le `$` de la fin.";
                                };
                            };
                        };
                    };
                    readonly defs: {
                        readonly utils: {
                            readonly public: {
                                readonly resolveConfigReadonly: {
                                    readonly key: "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY";
                                    readonly value: "Vérifie, valide et résout de façon initiale le chemin de la config pour en obtenir la config et en fournir les données de sa clé `libraries`.";
                                };
                            };
                        };
                    };
                    readonly params: {
                        readonly utils: {
                            readonly public: {
                                readonly configPath: {
                                    readonly key: "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH";
                                    readonly value: "Le chemin absolu de la config qu'importe la manière dont il est fourni. Cela dit, Comment Variables requiert désormais par défaut un fichier `comments.config.js` au dossier racine du projet en cours, tant pour sa `@comvar/cli` que pour ses extensions pour VS Code.";
                                };
                            };
                        };
                    };
                    readonly returns: {
                        readonly utils: {
                            readonly public: {
                                readonly resolveConfigReadonly: {
                                    readonly key: "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY";
                                    readonly value: "La config et ses données `libraries`, ou leur absence pour ces dernières via `null`, dans un objet `{success: true}` à ses clés `config` et `libraries` respectivement, avec aussi `libraryVariationKeys_libraryVariationValues` : une version aplatie et non-nulle de `libraries` pour en faciliter l'usage. Inclut aussi le `code` et le `SourceCode` ESLint du fichier de config, avec les listes de ses fichiers JSON importés pour en observer les changements. En cas d'erreur, un objet `{success: false}` est retourné à la place de sorte que les erreurs puissent être réutilisées de façons adéquates dans l'outil ligne de commande et dans les extensions pour VS Code.";
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly sharedVariables: {
            readonly words: {};
            readonly phrases: {
                readonly commentVariables: {
                    readonly key: "FR#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES";
                    readonly value: "Comment Variables";
                };
            };
            readonly wordsAndPhrases: {
                readonly public: {
                    readonly words: {};
                    readonly phrases: {
                        readonly commentVariables: {
                            readonly key: "FR#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES";
                            readonly value: "Comment Variables";
                        };
                    };
                };
            };
            readonly public: {
                readonly errors: {
                    readonly input: {
                        readonly statuses: {
                            readonly configPathSupposedToBeString: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING";
                                readonly value: "CONFIG_PATH_NOT_STRING";
                            };
                            readonly configPathSupposedToBeDotJs: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS";
                                readonly value: "CONFIG_PATH_NOT_DOT_JS";
                            };
                            readonly configPathSupposedToBeAbsolute: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE";
                                readonly value: "CONFIG_PATH_NOT_ABSOLUTE";
                            };
                            readonly noConfigFileFound: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND";
                                readonly value: "CONFIG_FILE_NOT_FOUND";
                            };
                            readonly configPathSupposedToBeFile: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE";
                                readonly value: "CONFIG_PATH_NOT_FILE";
                            };
                            readonly configModuleCouldntResolve: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE";
                                readonly value: "CONFIG_MODULE_NOT_RESOLVED";
                            };
                            readonly configCouldntPreZod: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD";
                                readonly value: "CONFIG_PRE_INVALID";
                            };
                            readonly configMustBeObject: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT";
                                readonly value: "CONFIG_NOT_OBJECT";
                            };
                        };
                    };
                    readonly config: {
                        readonly statuses: {
                            readonly librariesCouldntZod: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD";
                                readonly value: "LIBRARIES_INVALID";
                            };
                            readonly librariesShouldBeRecord: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD";
                                readonly value: "LIBRARIES_NOT_RECORD";
                            };
                            readonly librariesMustNotBeEmpty: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY";
                                readonly value: "LIBRARIES_EMPTY";
                            };
                            readonly librariesMustSubKey: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY";
                                readonly value: "LIBRARIES_NOT_SUBKEY_CONFORM";
                            };
                            readonly librariesRecordMustBeRecords: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS";
                                readonly value: "LIBRARIES_RECORD_NOT_RECORDS";
                            };
                            readonly librariesRecordsMustNotBeEmpty: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY";
                                readonly value: "LIBRARIES_RECORDS_EMPTY";
                            };
                            readonly librariesMustKey: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY";
                                readonly value: "LIBRARIES_NOT_KEY_CONFORM";
                            };
                            readonly librariesValuesMustBeStrings: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS";
                                readonly value: "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
                            };
                            readonly librariesValuesCannotBeEmptyTrimmed: {
                                readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED";
                                readonly value: "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED";
                            };
                            readonly dynamic: {
                                readonly MISPLACED_LIBRARY_VARIATION: {
                                    readonly key: "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION";
                                    readonly value: "MISPLACED_LIBRARY_VARIATION";
                                };
                            };
                        };
                    };
                };
                readonly strings: {
                    readonly _COMMENT: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT";
                        readonly value: "$COMMENT";
                    };
                    readonly subkeySeparator: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR";
                        readonly value: "#";
                    };
                    readonly defaultConfigFileName: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME";
                        readonly value: "comments.config.js";
                    };
                    readonly packageJsonFileName: {
                        readonly key: "FR#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME";
                        readonly value: "package.json";
                    };
                };
                readonly identifiers: {
                    readonly strings: {
                        readonly _COMMENT: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#_COMMENT";
                            readonly value: "$COMMENT";
                        };
                        readonly subkeySeparator: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR";
                            readonly value: "SUBKEY_SEPARATOR";
                        };
                        readonly defaultConfigFileName: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME";
                            readonly value: "DEFAULT_CONFIG_FILE_NAME";
                        };
                        readonly packageJsonFileName: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME";
                            readonly value: "PACKAGE_JSON_FILE_NAME";
                        };
                    };
                    readonly regexes: {
                        readonly configDataKeyRegex: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX";
                            readonly value: "configDataKeyRegex";
                        };
                        readonly configDataSubkeyRegex: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX";
                            readonly value: "configDataSubkeyRegex";
                        };
                        readonly flattenedConfigDataKeyLocalRegex: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX";
                            readonly value: "flattenedConfigDataKeyLocalRegex";
                        };
                        readonly flattenedConfigDataKeyGlobalRegex: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX";
                            readonly value: "flattenedConfigDataKeyGlobalRegex";
                        };
                        readonly flattenedConfigDataPlaceholderLocalRegex: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX";
                            readonly value: "flattenedConfigDataPlaceholderLocalRegex";
                        };
                        readonly flattenedConfigDataPlaceholderGlobalRegex: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX";
                            readonly value: "flattenedConfigDataPlaceholderGlobalRegex";
                        };
                    };
                    readonly functions: {
                        readonly resolveConfigReadonly: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY";
                            readonly value: "resolveConfigReadonly";
                        };
                    };
                    readonly arguments: {
                        readonly configPath: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CONFIGPATH";
                            readonly value: "configPath";
                        };
                    };
                    readonly properties: {
                        readonly libraries: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#LIBRARIES";
                            readonly value: "libraries";
                        };
                        readonly sameReference: {
                            readonly key: "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SAMEREFERENCE";
                            readonly value: "sameReference";
                        };
                    };
                };
            };
            readonly notRuntimeVariables: {
                readonly public: {};
            };
        };
    };
};
