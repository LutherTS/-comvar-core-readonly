export declare const errors: {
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
export declare const errorsInputMessages: {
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
export declare const errorsConfigMessages: {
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
export declare const forComposedVariables: {
    readonly variables: {
        readonly resolveConfigReadonly: {
            readonly key: "EN#FORCOMPOSEDVARIABLES#VARIABLES#RESOLVECONFIGREADONLY";
            readonly value: "resolveConfigReadonly";
        };
        readonly defaultConfigFileName: {
            readonly key: "EN#FORCOMPOSEDVARIABLES#VARIABLES#DEFAULTCONFIGFILENAME";
            readonly value: "defaultConfigFileName";
        };
        readonly packageJsonFileName: {
            readonly key: "EN#FORCOMPOSEDVARIABLES#VARIABLES#PACKAGEJSONFILENAME";
            readonly value: "packageJsonFileName";
        };
    };
    readonly arguments: {};
};
export declare const composedVariablesExclusives: {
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
        };
        readonly identifiers: {
            readonly strings: {};
        };
    };
    readonly variables: {
        readonly _COMMENT: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#_COMMENT";
            readonly value: "$COMMENT";
        };
        readonly subkeySeparator: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#SUBKEYSEPARATOR";
            readonly value: "subkeySeparator";
        };
        readonly defaultConfigFileName: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#DEFAULTCONFIGFILENAME";
            readonly value: "comments.config.js";
        };
        readonly packageJsonFileName: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#PACKAGEJSONFILENAME";
            readonly value: "package.json";
        };
        readonly libraries: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#LIBRARIES";
            readonly value: "libraries";
        };
        readonly sameReference: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#SAMEREFERENCE";
            readonly value: "sameReference";
        };
        readonly configDataKeyRegex: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#CONFIGDATAKEYREGEX";
            readonly value: "configDataKeyRegex";
        };
        readonly configDataSubkeyRegex: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#CONFIGDATASUBKEYREGEX";
            readonly value: "configDataSubkeyRegex";
        };
        readonly flattenedConfigDataKeyLocalRegex: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#FLATTENEDCONFIGDATAKEYLOCALREGEX";
            readonly value: "flattenedConfigDataKeyLocalRegex";
        };
        readonly flattenedConfigDataKeyGlobalRegex: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#FLATTENEDCONFIGDATAKEYGLOBALREGEX";
            readonly value: "flattenedConfigDataKeyGlobalRegex";
        };
        readonly flattenedConfigDataPlaceholderLocalRegex: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX";
            readonly value: "flattenedConfigDataPlaceholderLocalRegex";
        };
        readonly flattenedConfigDataPlaceholderGlobalRegex: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#VARIABLES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX";
            readonly value: "flattenedConfigDataPlaceholderGlobalRegex";
        };
    };
    readonly arguments: {
        readonly configPath: {
            readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#ARGUMENTS#CONFIGPATH";
            readonly value: "configPath";
        };
    };
    readonly dotJs: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#DOTJS";
        readonly value: ".js";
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
