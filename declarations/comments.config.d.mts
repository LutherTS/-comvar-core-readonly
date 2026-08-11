export declare const resolvedConfigData: {
    readonly en: {
        readonly tsDoc: {
            readonly src: {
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
                                readonly librariesValuesCannotBeEmptyStrings: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESCANNOTBEEMPTYSTRINGS";
                                    readonly value: "The config `libraries` key's record's records' values cannot be empty strings.";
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
                                readonly LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_STRINGS: {
                                    readonly key: "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_STRINGS";
                                    readonly value: "\"The config `libraries` key's record's records' values cannot be empty strings.\"";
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
                        readonly public: {
                            readonly _COMMENT: {
                                readonly key: "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#_COMMENT";
                                readonly value: "The absolute prefix for every single Comment Variables placeholder.";
                            };
                            readonly subKeySeparator: {
                                readonly key: "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#SUBKEYSEPARATOR";
                                readonly value: "The singular character that separates segments (or subkeys) in Comment Variables keys and placeholders.";
                            };
                            readonly defaultConfigFileName: {
                                readonly key: "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#DEFAULTCONFIGFILENAME";
                                readonly value: "The default file name considered at the project's root directory for the Comment Variables config.";
                            };
                            readonly packageJsonFileName: {
                                readonly key: "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#PACKAGEJSONFILENAME";
                                readonly value: "Useful to watch in order to refresh the Comment Variables config for `libraries` every time the project's `package.json` is updated (but not when it's created or deleted).";
                            };
                        };
                        readonly MODULE_TO_LOAD: {
                            readonly key: "EN#TSDOC#SRC#LIB#CONSTS#MODULE_TO_LOAD";
                            readonly value: "The shared `env` between `fresh-import-a.js` and `fresh-import-b.js` for the `freshImport` utility.";
                        };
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
                            readonly freshImport: {
                                readonly key: "EN#TSDOC#SRC#LIB#DEFS#UTILS#FRESHIMPORT";
                                readonly value: "Guarantees a fresh import of the config, negating the innate (and hidden) cache of the dynamic `import` utility.";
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
                            readonly moduleUrl: {
                                readonly key: "EN#TSDOC#SRC#LIB#PARAMS#UTILS#MODULEURL";
                                readonly value: "The absolute path of the module to import.";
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
                            readonly freshImport: {
                                readonly key: "EN#TSDOC#SRC#LIB#RETURNS#UTILS#FRESHIMPORT";
                                readonly value: "Either an object with its `default` property sets to the default export of the module successfully loaded, or `null` when an error arises. (Debugging is currently manual by looking at the error being caught in the child process.)";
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
        readonly forComposedVariables: {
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
        readonly composedVariablesExclusives: {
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
            readonly commentVariables: {
                readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#COMMENTVARIABLES";
                readonly value: "Comment Variables";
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
    };
    readonly fr: {
        readonly tsDoc: {
            readonly src: {
                readonly lib: {
                    readonly consts: {
                        readonly public: {
                            readonly _COMMENT: {
                                readonly key: "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#_COMMENT";
                                readonly value: "Le préfixe absolu de tout et chaque substitut Comment Variables.";
                            };
                            readonly subKeySeparator: {
                                readonly key: "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#SUBKEYSEPARATOR";
                                readonly value: "Le caractère singulier qui sépare les segments (ou sous-clés) de clés et substituts Comment Variables.";
                            };
                            readonly defaultConfigFileName: {
                                readonly key: "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#DEFAULTCONFIGFILENAME";
                                readonly value: "Le nom de fichier considéré par défaut au dossier racine du projet pour la config de Comment Variables.";
                            };
                            readonly packageJsonFileName: {
                                readonly key: "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#PACKAGEJSONFILENAME";
                                readonly value: "Particulièrement utile à surveiller afin de rafraîchir la config Comment Variables pour ses `libraries` à chaque fois que le `package.json` du projet est mis à jour (ignorant créations et suppressions).";
                            };
                        };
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
        readonly forComposedVariables: {
            readonly variables: {};
            readonly arguments: {};
        };
        readonly composedVariablesExclusives: {
            readonly variables: {};
            readonly arguments: {};
        };
    };
};
