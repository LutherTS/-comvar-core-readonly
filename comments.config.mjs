/** @private */
export const resolvedConfigData = /** @type {const} */ ({
  "en": {
    "tsDoc": {
      "src": {
        "comvar": {
          "items": {
            "CONFIG_PATH_SUPPOSED_TO_BE_STRING_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_STRING_STATUS",
              "value": "\"`configPath` is supposed to be a string.\""
            },
            "CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_DOT_JS_STATUS",
              "value": "\"`configPath` is supposed to be strictly JavaScript (`.js` only).\""
            },
            "CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_ABSOLUTE_STATUS",
              "value": "\"`configPath` is supposed to be absolute.\""
            },
            "NO_CONFIG_FILE_FOUND_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#NO_CONFIG_FILE_FOUND_STATUS",
              "value": "\"No config file found for Comment Variables.\""
            },
            "CONFIG_PATH_SUPPOSED_TO_BE_FILE_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_PATH_SUPPOSED_TO_BE_FILE_STATUS",
              "value": "\"`configPath` is supposed to be a file.\""
            },
            "CONFIG_MODULE_COULDNT_RESOLVE_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_MODULE_COULDNT_RESOLVE_STATUS",
              "value": "\"Config module could not get resolved. (Most probably due to fatal syntax.)\""
            },
            "CONFIG_COULDNT_PRE_ZOD_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_COULDNT_PRE_ZOD_STATUS",
              "value": "\"The config could not pass pre-validation from zod.\""
            },
            "CONFIG_MUST_BE_OBJECT_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#CONFIG_MUST_BE_OBJECT_STATUS",
              "value": "\"Invalid config format. The config must only be default-exported as an object.\""
            },
            "LIBRARIES_COULDNT_ZOD_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_COULDNT_ZOD_STATUS",
              "value": "\"The config's `libraries` key's value could not pass validation from zod.\""
            },
            "LIBRARIES_SHOULD_BE_RECORD_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_SHOULD_BE_RECORD_STATUS",
              "value": "\"The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).\""
            },
            "LIBRARIES_MUST_NOT_BE_EMPTY_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_NOT_BE_EMPTY_STATUS",
              "value": "\"The config `libraries` key's record must not be empty.\""
            },
            "LIBRARIES_MUST_SUB_KEY_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_SUB_KEY_STATUS",
              "value": "\"The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data.\""
            },
            "LIBRARIES_RECORD_MUST_BE_RECORDS_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_RECORD_MUST_BE_RECORDS_STATUS",
              "value": "\"The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values).\""
            },
            "LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_RECORDS_MUST_NOT_BE_EMPTY_STATUS",
              "value": "\"The config `libraries` key's record's records must not be empty.\""
            },
            "LIBRARIES_MUST_KEY_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_MUST_KEY_STATUS",
              "value": "\"The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data.\""
            },
            "LIBRARIES_VALUES_MUST_BE_STRINGS_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_VALUES_MUST_BE_STRINGS_STATUS",
              "value": "\"The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with).\""
            },
            "LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_STATUS": {
              "key": "EN#TSDOC#SRC#COMVAR#ITEMS#LIBRARIES_VALUES_CANNOT_BE_EMPTY_TRIMMED_STATUS",
              "value": "\"The config `libraries` key's record's records' values cannot be empty trimmed.\""
            },
            "public": {
              "_COMMENT": {
                "key": "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT",
                "value": "The absolute prefix for every single Comment Variables placeholder."
              },
              "SUBKEY_SEPARATOR": {
                "key": "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR",
                "value": "The singular character that separates segments (or subkeys) in Comment Variables keys and placeholders."
              },
              "DEFAULT_CONFIG_FILE_NAME": {
                "key": "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME",
                "value": "The default file name considered at the project's root directory for the Comment Variables config."
              },
              "PACKAGE_JSON_FILE_NAME": {
                "key": "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME",
                "value": "Useful to watch in order to refresh the Comment Variables config for `libraries` every time the project's `package.json` is updated (but not when it's created or deleted)."
              }
            }
          }
        },
        "consts": {
          "errors": {
            "input": {
              "messages": {
                "configPathSupposedToBeString": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBESTRING",
                  "value": "`configPath` is supposed to be a string."
                },
                "configPathSupposedToBeDotJs": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEDOTJS",
                  "value": "`configPath` is supposed to be strictly JavaScript (`.js` only)."
                },
                "configPathSupposedToBeAbsolute": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEABSOLUTE",
                  "value": "`configPath` is supposed to be absolute."
                },
                "noConfigFileFound": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#NOCONFIGFILEFOUND",
                  "value": "No config file found for Comment Variables."
                },
                "configPathSupposedToBeFile": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEFILE",
                  "value": "`configPath` is supposed to be a file."
                },
                "configModuleCouldntResolve": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGMODULECOULDNTRESOLVE",
                  "value": "Config module could not get resolved. (Most probably due to fatal syntax.)"
                },
                "configCouldntPreZod": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGCOULDNTPREZOD",
                  "value": "The config could not pass pre-validation from zod."
                },
                "configMustBeObject": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#MESSAGES#CONFIGMUSTBEOBJECT",
                  "value": "Invalid config format. The config must only be default-exported as an object."
                }
              },
              "statuses": {
                "CONFIGPATH_NOT_STRING": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_STRING",
                  "value": "\"`configPath` is supposed to be a string.\""
                },
                "CONFIGPATH_NOT_DOT_JS": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_DOT_JS",
                  "value": "\"`configPath` is supposed to be strictly JavaScript (`.js` only).\""
                },
                "CONFIGPATH_NOT_ABSOLUTE": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_ABSOLUTE",
                  "value": "\"`configPath` is supposed to be absolute.\""
                },
                "CONFIG_FILE_NOT_FOUND": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_FILE_NOT_FOUND",
                  "value": "\"No config file found for Comment Variables.\""
                },
                "CONFIGPATH_NOT_FILE": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIGPATH_NOT_FILE",
                  "value": "\"`configPath` is supposed to be a file.\""
                },
                "CONFIG_MODULE_NOT_RESOLVED": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_MODULE_NOT_RESOLVED",
                  "value": "\"Config module could not get resolved. (Most probably due to fatal syntax.)\""
                },
                "CONFIG_PRE_INVALID": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_PRE_INVALID",
                  "value": "\"The config could not pass pre-validation from zod.\""
                },
                "CONFIG_NOT_OBJECT": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#INPUT#STATUSES#CONFIG_NOT_OBJECT",
                  "value": "\"Invalid config format. The config must only be default-exported as an object.\""
                }
              }
            },
            "config": {
              "messages": {
                "librariesCouldntZod": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESCOULDNTZOD",
                  "value": "The config's `libraries` key's value could not pass validation from zod."
                },
                "librariesShouldBeRecord": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESSHOULDBERECORD",
                  "value": "The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations)."
                },
                "librariesMustNotBeEmpty": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTNOTBEEMPTY",
                  "value": "The config `libraries` key's record must not be empty."
                },
                "librariesMustSubKey": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTSUBKEY",
                  "value": "The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data."
                },
                "librariesRecordMustBeRecords": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDMUSTBERECORDS",
                  "value": "The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values)."
                },
                "librariesRecordsMustNotBeEmpty": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDSMUSTNOTBEEMPTY",
                  "value": "The config `libraries` key's record's records must not be empty."
                },
                "librariesMustKey": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTKEY",
                  "value": "The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data."
                },
                "librariesValuesMustBeStrings": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESMUSTBESTRINGS",
                  "value": "The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with)."
                },
                "librariesValuesCannotBeEmptyTrimmed": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED",
                  "value": "The config `libraries` key's record's records' values cannot be empty trimmed."
                }
              },
              "statuses": {
                "LIBRARIES_INVALID": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_INVALID",
                  "value": "\"The config's `libraries` key's value could not pass validation from zod.\""
                },
                "LIBRARIES_NOT_RECORD": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_NOT_RECORD",
                  "value": "\"The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).\""
                },
                "LIBRARIES_EMPTY": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_EMPTY",
                  "value": "\"The config `libraries` key's record must not be empty.\""
                },
                "LIBRARIES_NOT_SUBKEY_CONFORM": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_NOT_SUBKEY_CONFORM",
                  "value": "\"The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data.\""
                },
                "LIBRARIES_RECORD_NOT_RECORDS": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORD_NOT_RECORDS",
                  "value": "\"The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values).\""
                },
                "LIBRARIES_RECORDS_EMPTY": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORDS_EMPTY",
                  "value": "\"The config `libraries` key's record's records must not be empty.\""
                },
                "LIBRARIES_NOT_KEY_CONFORM": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_NOT_KEY_CONFORM",
                  "value": "\"The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data.\""
                },
                "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS",
                  "value": "\"The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with).\""
                },
                "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED": {
                  "key": "EN#TSDOC#SRC#CONSTS#ERRORS#CONFIG#STATUSES#LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED",
                  "value": "\"The config `libraries` key's record's records' values cannot be empty trimmed.\""
                }
              }
            }
          }
        },
        "lib": {
          "consts": {
            "public": {},
            "regexes": {
              "public": {
                "configDataKey": {
                  "key": "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY",
                  "value": "Ensures config `data` keys should only include lowercase letters (`Ll`), uppercase letters (`Lu`), other letters (`Lo`), dash punctuation (`Pd`), connector punctuation (`Pc`), numbers (`N`), and whitespaces (`s`)."
                },
                "configDataSubkey": {
                  "key": "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY",
                  "value": "Same as `configDataKeyRegex` but without lowercase letters (`Ll`) replaced by uppercase letters (`Lu`), and without dash punctuation (`Pd`), connector punctuation (`Pc`), and whitespaces (`s`) replaced by underscores (`_`)."
                },
                "flattenedConfigDataKeyLocal": {
                  "key": "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL",
                  "value": "Same as `configDataSubkeyRegex` but with the `#` character that links each subkey together, ensuring the string is made of at least two subkeys since the first variant subkey is mandatory, while ensuring that the `#` character does not end the string. Also captures both the subkey prefix and the rest of the flattened key."
                },
                "flattenedConfigDataKeyGlobal": {
                  "key": "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL",
                  "value": "Same as `flattenedConfigDataKeyLocalRegex` but globally, while removing the starting `^` and the ending `$`."
                },
                "flattenedConfigDataPlaceholderLocal": {
                  "key": "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL",
                  "value": "Same as `flattenedConfigDataKeyLocalRegex` but taking the prefix `$COMMENT` and its `#` into consideration, with a single capture group for the entire flattened key."
                },
                "flattenedConfigDataPlaceholderGlobal": {
                  "key": "EN#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL",
                  "value": "Same as `flattenedConfigDataPlaceholderLocalRegex` but globally, while removing the starting `^` and the ending `$`."
                }
              }
            }
          },
          "defs": {
            "utils": {
              "public": {
                "resolveConfigReadonly": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY",
                  "value": "Initially verifies, validates and resolves the config path to retrieve the config and provide its `libraries` key data."
                }
              }
            }
          },
          "params": {
            "utils": {
              "public": {
                "configPath": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH",
                  "value": "The absolute path of the config regardless of the manner through which it is provided. That being said, Comment Variables now requires a default `comments.config.js` at the project's root directory for both its `@comvar/cli` and its extensions for VS Code."
                }
              }
            }
          },
          "returns": {
            "utils": {
              "public": {
                "resolveConfigReadonly": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY",
                  "value": "The config and its `libraries` data, or lack thereof for the latter via `null`, inside a `{success: true}` object, at its `config` and `libraries` keys respectively, along with the flattened, non-null `libraryVariationKeys_libraryVariationValues` data for easier consumption. Also includes the `code` and the ESLint `SourceCode` of the config file, along with its lists of imported JSON files to be watched for changes. In case of an error, a `{success: false}` object is returned instead so that errors can be reused adequately on the CLI and in the extensions for VS Code."
                }
              }
            }
          }
        },
        "tests": {
          "defs": {
            "utils": {
              "assertFailureWithMessage": {
                "key": "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTFAILUREWITHMESSAGE",
                "value": "Asserts that `resolveConfigReadonly` fails when it should, with only the message of the error specified since its status inferred."
              },
              "assertErrorWithMessage": {
                "key": "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTERRORWITHMESSAGE",
                "value": "Asserts that `resolveConfigReadonly` fails when it should, with only the message of the error specified since its status inferred. Here, the error message is prefixed with `\"ERROR. \"` to specify a leading user-facing error."
              },
              "assertFailureWithStatus": {
                "key": "EN#TSDOC#SRC#TESTS#DEFS#UTILS#ASSERTFAILUREWITHSTATUS",
                "value": "Asserts that `resolveConfigReadonly` fails when it should, with only the status of the error specified since the message is dynamic."
              }
            }
          },
          "params": {
            "utils": {
              "resolveConfigReadonlyResults": {
                "key": "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#RESOLVECONFIGREADONLYRESULTS",
                "value": "The results of the `resolveConfigReadonly` instance called in the test, whose success or failure is evaluated via its `success` key's boolean value."
              },
              "expectedMessage": {
                "key": "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#EXPECTEDMESSAGE",
                "value": "The expected message of the error that should be encountered during failure, from which the status can be inferred."
              },
              "expectedStatus": {
                "key": "EN#TSDOC#SRC#TESTS#PARAMS#UTILS#EXPECTEDSTATUS",
                "value": "The expected status of the error that should be encountered during failure."
              }
            }
          },
          "returns": {
            "utils": {
              "assertFailureWithMessage": {
                "key": "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTFAILUREWITHMESSAGE",
                "value": "Void."
              },
              "assertErrorWithMessage": {
                "key": "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTERRORWITHMESSAGE",
                "value": "Void."
              },
              "assertFailureWithStatus": {
                "key": "EN#TSDOC#SRC#TESTS#RETURNS#UTILS#ASSERTFAILUREWITHSTATUS",
                "value": "Void."
              }
            }
          }
        }
      }
    },
    "composedVariablesExclusives": {
      "words": {},
      "phrases": {},
      "runtimeVariables": {
        "errors": {
          "input": {
            "messages": {
              "configPathSupposedToBeString": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBESTRING",
                "value": "`configPath` is supposed to be a string."
              },
              "configPathSupposedToBeDotJs": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEDOTJS",
                "value": "`configPath` is supposed to be strictly JavaScript (`.js` only)."
              },
              "configPathSupposedToBeAbsolute": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEABSOLUTE",
                "value": "`configPath` is supposed to be absolute."
              },
              "noConfigFileFound": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#NOCONFIGFILEFOUND",
                "value": "No config file found for Comment Variables."
              },
              "configPathSupposedToBeFile": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGPATHSUPPOSEDTOBEFILE",
                "value": "`configPath` is supposed to be a file."
              },
              "configModuleCouldntResolve": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGMODULECOULDNTRESOLVE",
                "value": "Config module could not get resolved. (Most probably due to fatal syntax.)"
              },
              "configCouldntPreZod": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGCOULDNTPREZOD",
                "value": "The config could not pass pre-validation from zod."
              },
              "configMustBeObject": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#MESSAGES#CONFIGMUSTBEOBJECT",
                "value": "Invalid config format. The config must only be default-exported as an object."
              }
            },
            "statuses": {
              "configPathSupposedToBeString": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING",
                "value": "CONFIG_PATH_NOT_STRING"
              },
              "configPathSupposedToBeDotJs": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS",
                "value": "CONFIG_PATH_NOT_DOT_JS"
              },
              "configPathSupposedToBeAbsolute": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE",
                "value": "CONFIG_PATH_NOT_ABSOLUTE"
              },
              "noConfigFileFound": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND",
                "value": "CONFIG_FILE_NOT_FOUND"
              },
              "configPathSupposedToBeFile": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE",
                "value": "CONFIG_PATH_NOT_FILE"
              },
              "configModuleCouldntResolve": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE",
                "value": "CONFIG_MODULE_NOT_RESOLVED"
              },
              "configCouldntPreZod": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD",
                "value": "CONFIG_PRE_INVALID"
              },
              "configMustBeObject": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT",
                "value": "CONFIG_NOT_OBJECT"
              }
            }
          },
          "config": {
            "messages": {
              "librariesCouldntZod": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESCOULDNTZOD",
                "value": "The config's `libraries` key's value could not pass validation from zod."
              },
              "librariesShouldBeRecord": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESSHOULDBERECORD",
                "value": "The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations)."
              },
              "librariesMustNotBeEmpty": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTNOTBEEMPTY",
                "value": "The config `libraries` key's record must not be empty."
              },
              "librariesMustSubKey": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTSUBKEY",
                "value": "The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data."
              },
              "librariesRecordMustBeRecords": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDMUSTBERECORDS",
                "value": "The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values)."
              },
              "librariesRecordsMustNotBeEmpty": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESRECORDSMUSTNOTBEEMPTY",
                "value": "The config `libraries` key's record's records must not be empty."
              },
              "librariesMustKey": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESMUSTKEY",
                "value": "The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data."
              },
              "librariesValuesMustBeStrings": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESMUSTBESTRINGS",
                "value": "The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with)."
              },
              "librariesValuesCannotBeEmptyTrimmed": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#MESSAGES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED",
                "value": "The config `libraries` key's record's records' values cannot be empty trimmed."
              }
            },
            "statuses": {
              "librariesCouldntZod": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD",
                "value": "LIBRARIES_INVALID"
              },
              "librariesShouldBeRecord": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD",
                "value": "LIBRARIES_NOT_RECORD"
              },
              "librariesMustNotBeEmpty": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY",
                "value": "LIBRARIES_EMPTY"
              },
              "librariesMustSubKey": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY",
                "value": "LIBRARIES_NOT_SUBKEY_CONFORM"
              },
              "librariesRecordMustBeRecords": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS",
                "value": "LIBRARIES_RECORD_NOT_RECORDS"
              },
              "librariesRecordsMustNotBeEmpty": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY",
                "value": "LIBRARIES_RECORDS_EMPTY"
              },
              "librariesMustKey": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY",
                "value": "LIBRARIES_NOT_KEY_CONFORM"
              },
              "librariesValuesMustBeStrings": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS",
                "value": "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS"
              },
              "librariesValuesCannotBeEmptyTrimmed": {
                "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED",
                "value": "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED"
              },
              "dynamic": {
                "MISPLACED_LIBRARY_VARIATION": {
                  "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION",
                  "value": "MISPLACED_LIBRARY_VARIATION"
                }
              }
            }
          }
        },
        "miscellaneous": {
          "dotJs": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#DOTJS",
            "value": ".js"
          }
        },
        "strings": {
          "_COMMENT": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#_COMMENT",
            "value": "$COMMENT"
          },
          "subkeySeparator": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#SUBKEYSEPARATOR",
            "value": "#"
          },
          "defaultConfigFileName": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#DEFAULTCONFIGFILENAME",
            "value": "comments.config.js"
          },
          "packageJsonFileName": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#STRINGS#PACKAGEJSONFILENAME",
            "value": "package.json"
          }
        },
        "identifiers": {
          "strings": {
            "_COMMENT": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#_COMMENT",
              "value": "$COMMENT"
            },
            "subkeySeparator": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR",
              "value": "SUBKEY_SEPARATOR"
            },
            "defaultConfigFileName": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME",
              "value": "DEFAULT_CONFIG_FILE_NAME"
            },
            "packageJsonFileName": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME",
              "value": "PACKAGE_JSON_FILE_NAME"
            }
          },
          "regexes": {
            "configDataKeyRegex": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX",
              "value": "configDataKeyRegex"
            },
            "configDataSubkeyRegex": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX",
              "value": "configDataSubkeyRegex"
            },
            "flattenedConfigDataKeyLocalRegex": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX",
              "value": "flattenedConfigDataKeyLocalRegex"
            },
            "flattenedConfigDataKeyGlobalRegex": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX",
              "value": "flattenedConfigDataKeyGlobalRegex"
            },
            "flattenedConfigDataPlaceholderLocalRegex": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX",
              "value": "flattenedConfigDataPlaceholderLocalRegex"
            },
            "flattenedConfigDataPlaceholderGlobalRegex": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX",
              "value": "flattenedConfigDataPlaceholderGlobalRegex"
            }
          },
          "functions": {
            "resolveConfigReadonly": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY",
              "value": "resolveConfigReadonly"
            }
          },
          "arguments": {
            "configPath": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#ARGUMENTS#CONFIGPATH",
              "value": "configPath"
            }
          },
          "properties": {
            "libraries": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#LIBRARIES",
              "value": "libraries"
            },
            "sameReference": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#SAMEREFERENCE",
              "value": "sameReference"
            }
          }
        }
      },
      "couldntPreZod": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#COULDNTPREZOD",
        "value": "could not pass pre-validation from zod"
      },
      "couldntZod": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#COULDNTZOD",
        "value": "could not pass validation from zod"
      },
      "_theConfig": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_THECONFIG",
        "value": "The config"
      },
      "keyValue": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#KEYVALUE",
        "value": "key's value"
      },
      "ifProvided": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#IFPROVIDED",
        "value": "if provided"
      },
      "shouldOnlyBe": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SHOULDONLYBE",
        "value": "should only be"
      },
      "mustOnlyBe": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#MUSTONLYBE",
        "value": "must only be"
      },
      "_asserts": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_ASSERTS",
        "value": "Asserts"
      },
      "whenItShould": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WHENITSHOULD",
        "value": "when it should"
      },
      "thatShouldFailure": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#THATSHOULDFAILURE",
        "value": "that should be encountered during failure"
      },
      "_void": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_VOID",
        "value": "Void"
      }
    },
    "sharedVariables": {
      "words": {},
      "phrases": {
        "commentVariables": {
          "key": "EN#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES",
          "value": "Comment Variables"
        }
      },
      "wordsAndPhrases": {
        "public": {
          "words": {},
          "phrases": {
            "commentVariables": {
              "key": "EN#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES",
              "value": "Comment Variables"
            }
          }
        }
      },
      "public": {
        "errors": {
          "input": {
            "statuses": {
              "configPathSupposedToBeString": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING",
                "value": "CONFIG_PATH_NOT_STRING"
              },
              "configPathSupposedToBeDotJs": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS",
                "value": "CONFIG_PATH_NOT_DOT_JS"
              },
              "configPathSupposedToBeAbsolute": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE",
                "value": "CONFIG_PATH_NOT_ABSOLUTE"
              },
              "noConfigFileFound": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND",
                "value": "CONFIG_FILE_NOT_FOUND"
              },
              "configPathSupposedToBeFile": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE",
                "value": "CONFIG_PATH_NOT_FILE"
              },
              "configModuleCouldntResolve": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE",
                "value": "CONFIG_MODULE_NOT_RESOLVED"
              },
              "configCouldntPreZod": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD",
                "value": "CONFIG_PRE_INVALID"
              },
              "configMustBeObject": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT",
                "value": "CONFIG_NOT_OBJECT"
              }
            }
          },
          "config": {
            "statuses": {
              "librariesCouldntZod": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD",
                "value": "LIBRARIES_INVALID"
              },
              "librariesShouldBeRecord": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD",
                "value": "LIBRARIES_NOT_RECORD"
              },
              "librariesMustNotBeEmpty": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY",
                "value": "LIBRARIES_EMPTY"
              },
              "librariesMustSubKey": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY",
                "value": "LIBRARIES_NOT_SUBKEY_CONFORM"
              },
              "librariesRecordMustBeRecords": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS",
                "value": "LIBRARIES_RECORD_NOT_RECORDS"
              },
              "librariesRecordsMustNotBeEmpty": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY",
                "value": "LIBRARIES_RECORDS_EMPTY"
              },
              "librariesMustKey": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY",
                "value": "LIBRARIES_NOT_KEY_CONFORM"
              },
              "librariesValuesMustBeStrings": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS",
                "value": "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS"
              },
              "librariesValuesCannotBeEmptyTrimmed": {
                "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED",
                "value": "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED"
              },
              "dynamic": {
                "MISPLACED_LIBRARY_VARIATION": {
                  "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION",
                  "value": "MISPLACED_LIBRARY_VARIATION"
                }
              }
            }
          }
        },
        "strings": {
          "_COMMENT": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT",
            "value": "$COMMENT"
          },
          "subkeySeparator": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR",
            "value": "#"
          },
          "defaultConfigFileName": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME",
            "value": "comments.config.js"
          },
          "packageJsonFileName": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME",
            "value": "package.json"
          }
        },
        "identifiers": {
          "strings": {
            "_COMMENT": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#_COMMENT",
              "value": "$COMMENT"
            },
            "subkeySeparator": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR",
              "value": "SUBKEY_SEPARATOR"
            },
            "defaultConfigFileName": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME",
              "value": "DEFAULT_CONFIG_FILE_NAME"
            },
            "packageJsonFileName": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME",
              "value": "PACKAGE_JSON_FILE_NAME"
            }
          },
          "regexes": {
            "configDataKeyRegex": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX",
              "value": "configDataKeyRegex"
            },
            "configDataSubkeyRegex": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX",
              "value": "configDataSubkeyRegex"
            },
            "flattenedConfigDataKeyLocalRegex": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX",
              "value": "flattenedConfigDataKeyLocalRegex"
            },
            "flattenedConfigDataKeyGlobalRegex": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX",
              "value": "flattenedConfigDataKeyGlobalRegex"
            },
            "flattenedConfigDataPlaceholderLocalRegex": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX",
              "value": "flattenedConfigDataPlaceholderLocalRegex"
            },
            "flattenedConfigDataPlaceholderGlobalRegex": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX",
              "value": "flattenedConfigDataPlaceholderGlobalRegex"
            }
          },
          "functions": {
            "resolveConfigReadonly": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY",
              "value": "resolveConfigReadonly"
            }
          },
          "arguments": {
            "configPath": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CONFIGPATH",
              "value": "configPath"
            }
          },
          "properties": {
            "libraries": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#LIBRARIES",
              "value": "libraries"
            },
            "sameReference": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SAMEREFERENCE",
              "value": "sameReference"
            }
          }
        }
      },
      "notRuntimeVariables": {
        "public": {}
      }
    }
  },
  "fr": {
    "tsDoc": {
      "src": {
        "comvar": {
          "items": {
            "public": {
              "_COMMENT": {
                "key": "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT",
                "value": "Le préfixe absolu de tout et chaque substitut Comment Variables."
              },
              "SUBKEY_SEPARATOR": {
                "key": "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR",
                "value": "Le caractère singulier qui sépare les segments (ou sous-clés) de clés et substituts Comment Variables."
              },
              "DEFAULT_CONFIG_FILE_NAME": {
                "key": "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME",
                "value": "Le nom de fichier considéré par défaut au dossier racine du projet pour la config de Comment Variables."
              },
              "PACKAGE_JSON_FILE_NAME": {
                "key": "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME",
                "value": "Particulièrement utile à surveiller afin de rafraîchir la config Comment Variables pour ses `libraries` à chaque fois que le `package.json` du projet est mis à jour (ignorant créations et suppressions)."
              }
            }
          }
        },
        "lib": {
          "consts": {
            "public": {},
            "regexes": {
              "public": {
                "configDataKey": {
                  "key": "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY",
                  "value": "S'assure que les clés `data` de la config ne doivent inclure que des lettres minuscules (`Ll`), lettres majuscules (`Lu`), d'autres lettres (`Lo`), de la ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`), des chiffres (`N`) et des caractères d'espacement (`s`)."
                },
                "configDataSubkey": {
                  "key": "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY",
                  "value": "Pareil que `configDataKeyRegex` mais sans les lettres minuscules (`Ll`) remplacées par des lettres majuscules (`Lu`), et sans ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`) et caractères d'espacement (`s`) remplacés par des tirets bas (`_`)."
                },
                "flattenedConfigDataKeyLocal": {
                  "key": "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL",
                  "value": "Pareil que `configDataSubkeyRegex` mais avec le caractère `#` qui connecte les sous-clés les unes aux autres, s'assurant que la chaîne de caractères comprenne au moins deux sous-clés puisque la première attribuée au variant est obligatoire, tout en s'assurant que le caractère `#` ne termine pas la chaîne de caractères. Capture aussi tant la sous-clé préfixe que le reste de la clé aplatie."
                },
                "flattenedConfigDataKeyGlobal": {
                  "key": "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL",
                  "value": "Pareil que `flattenedConfigDataKeyLocalRegex` mais global, tout en enlevant le `^` du début et le `$` de la fin."
                },
                "flattenedConfigDataPlaceholderLocal": {
                  "key": "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL",
                  "value": "Pareil que `flattenedConfigDataKeyLocalRegex` mais prenant en compte le préfixe `$COMMENT` et son caractère `#`, avec un groupe de capture unique pour la clé aplatie tout entière."
                },
                "flattenedConfigDataPlaceholderGlobal": {
                  "key": "FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL",
                  "value": "Pareil que `flattenedConfigDataPlaceholderLocalRegex` mais global, tout en enlevant le `^` du début et le `$` de la fin."
                }
              }
            }
          },
          "defs": {
            "utils": {
              "public": {
                "resolveConfigReadonly": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY",
                  "value": "Vérifie, valide et résout de façon initiale le chemin de la config pour en obtenir la config et en fournir les données de sa clé `libraries`."
                }
              }
            }
          },
          "params": {
            "utils": {
              "public": {
                "configPath": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH",
                  "value": "Le chemin absolu de la config qu'importe la manière dont il est fourni. Cela dit, Comment Variables requiert désormais par défaut un fichier `comments.config.js` au dossier racine du projet en cours, tant pour sa `@comvar/cli` que pour ses extensions pour VS Code."
                }
              }
            }
          },
          "returns": {
            "utils": {
              "public": {
                "resolveConfigReadonly": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY",
                  "value": "La config et ses données `libraries`, ou leur absence pour ces dernières via `null`, dans un objet `{success: true}` à ses clés `config` et `libraries` respectivement, avec aussi `libraryVariationKeys_libraryVariationValues` : une version aplatie et non-nulle de `libraries` pour en faciliter l'usage. Inclut aussi le `code` et le `SourceCode` ESLint du fichier de config, avec les listes de ses fichiers JSON importés pour en observer les changements. En cas d'erreur, un objet `{success: false}` est retourné à la place de sorte que les erreurs puissent être réutilisées de façons adéquates dans l'outil ligne de commande et dans les extensions pour VS Code."
                }
              }
            }
          }
        }
      }
    },
    "sharedVariables": {
      "words": {},
      "phrases": {
        "commentVariables": {
          "key": "FR#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES",
          "value": "Comment Variables"
        }
      },
      "wordsAndPhrases": {
        "public": {
          "words": {},
          "phrases": {
            "commentVariables": {
              "key": "FR#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES",
              "value": "Comment Variables"
            }
          }
        }
      },
      "public": {
        "errors": {
          "input": {
            "statuses": {
              "configPathSupposedToBeString": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING",
                "value": "CONFIG_PATH_NOT_STRING"
              },
              "configPathSupposedToBeDotJs": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS",
                "value": "CONFIG_PATH_NOT_DOT_JS"
              },
              "configPathSupposedToBeAbsolute": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE",
                "value": "CONFIG_PATH_NOT_ABSOLUTE"
              },
              "noConfigFileFound": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND",
                "value": "CONFIG_FILE_NOT_FOUND"
              },
              "configPathSupposedToBeFile": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE",
                "value": "CONFIG_PATH_NOT_FILE"
              },
              "configModuleCouldntResolve": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE",
                "value": "CONFIG_MODULE_NOT_RESOLVED"
              },
              "configCouldntPreZod": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD",
                "value": "CONFIG_PRE_INVALID"
              },
              "configMustBeObject": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT",
                "value": "CONFIG_NOT_OBJECT"
              }
            }
          },
          "config": {
            "statuses": {
              "librariesCouldntZod": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD",
                "value": "LIBRARIES_INVALID"
              },
              "librariesShouldBeRecord": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD",
                "value": "LIBRARIES_NOT_RECORD"
              },
              "librariesMustNotBeEmpty": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY",
                "value": "LIBRARIES_EMPTY"
              },
              "librariesMustSubKey": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY",
                "value": "LIBRARIES_NOT_SUBKEY_CONFORM"
              },
              "librariesRecordMustBeRecords": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS",
                "value": "LIBRARIES_RECORD_NOT_RECORDS"
              },
              "librariesRecordsMustNotBeEmpty": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY",
                "value": "LIBRARIES_RECORDS_EMPTY"
              },
              "librariesMustKey": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY",
                "value": "LIBRARIES_NOT_KEY_CONFORM"
              },
              "librariesValuesMustBeStrings": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS",
                "value": "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS"
              },
              "librariesValuesCannotBeEmptyTrimmed": {
                "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED",
                "value": "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED"
              },
              "dynamic": {
                "MISPLACED_LIBRARY_VARIATION": {
                  "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION",
                  "value": "MISPLACED_LIBRARY_VARIATION"
                }
              }
            }
          }
        },
        "strings": {
          "_COMMENT": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT",
            "value": "$COMMENT"
          },
          "subkeySeparator": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR",
            "value": "#"
          },
          "defaultConfigFileName": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME",
            "value": "comments.config.js"
          },
          "packageJsonFileName": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME",
            "value": "package.json"
          }
        },
        "identifiers": {
          "strings": {
            "_COMMENT": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#_COMMENT",
              "value": "$COMMENT"
            },
            "subkeySeparator": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR",
              "value": "SUBKEY_SEPARATOR"
            },
            "defaultConfigFileName": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME",
              "value": "DEFAULT_CONFIG_FILE_NAME"
            },
            "packageJsonFileName": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME",
              "value": "PACKAGE_JSON_FILE_NAME"
            }
          },
          "regexes": {
            "configDataKeyRegex": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX",
              "value": "configDataKeyRegex"
            },
            "configDataSubkeyRegex": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX",
              "value": "configDataSubkeyRegex"
            },
            "flattenedConfigDataKeyLocalRegex": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX",
              "value": "flattenedConfigDataKeyLocalRegex"
            },
            "flattenedConfigDataKeyGlobalRegex": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX",
              "value": "flattenedConfigDataKeyGlobalRegex"
            },
            "flattenedConfigDataPlaceholderLocalRegex": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX",
              "value": "flattenedConfigDataPlaceholderLocalRegex"
            },
            "flattenedConfigDataPlaceholderGlobalRegex": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX",
              "value": "flattenedConfigDataPlaceholderGlobalRegex"
            }
          },
          "functions": {
            "resolveConfigReadonly": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY",
              "value": "resolveConfigReadonly"
            }
          },
          "arguments": {
            "configPath": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CONFIGPATH",
              "value": "configPath"
            }
          },
          "properties": {
            "libraries": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#LIBRARIES",
              "value": "libraries"
            },
            "sameReference": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SAMEREFERENCE",
              "value": "sameReference"
            }
          }
        }
      },
      "notRuntimeVariables": {
        "public": {}
      }
    }
  }
})