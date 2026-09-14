export declare const errorInputMessages: {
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
export declare const errorInputStatuses: {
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
export declare const errorConfigMessages: {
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
export declare const errorConfigStatuses: {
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
export declare const errorConfigStatusesDynamic: {
    readonly MISPLACED_LIBRARY_VARIATION: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION";
        readonly value: "MISPLACED_LIBRARY_VARIATION";
    };
};
export declare const miscellaneous: {
    readonly dotJs: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#DOTJS";
        readonly value: ".js";
    };
};
export declare const strings: {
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
export declare const stringIdentifiers: {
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
export declare const regexIdentifiers: {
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
export declare const functionIdentifiers: {
    readonly resolveConfigReadonly: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY";
        readonly value: "resolveConfigReadonly";
    };
};
export declare const argumentIdentifiers: {
    readonly configPath: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#ARGUMENTS#CONFIGPATH";
        readonly value: "configPath";
    };
};
export declare const propertyIdentifiers: {
    readonly libraries: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#LIBRARIES";
        readonly value: "libraries";
    };
    readonly sameReference: {
        readonly key: "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#SAMEREFERENCE";
        readonly value: "sameReference";
    };
};
