export declare const configPreStaticErrorMessages: readonly ["Invalid config format. The config must only be default-exported as an object."];
export declare const configPreStaticErrorMessagesSet: Set<"Invalid config format. The config must only be default-exported as an object.">;
export declare const configPreStaticErrorStatuses: readonly ["CONFIG_NOT_OBJECT"];
export declare const configPreStaticErrorStatusesSet: Set<"CONFIG_NOT_OBJECT">;
export declare const configPreStaticErrorMessages_errorStatuses: {
    "Invalid config format. The config must only be default-exported as an object.": "CONFIG_NOT_OBJECT";
};
export declare const inputStaticErrorMessages_errorStatuses: {
    readonly "Invalid config format. The config must only be default-exported as an object.": "CONFIG_NOT_OBJECT";
    readonly "`configPath` is supposed to be a string.": "CONFIG_PATH_NOT_STRING";
    readonly "`configPath` is supposed to be strictly JavaScript (`.js` only).": "CONFIG_PATH_NOT_DOT_JS";
    readonly "`configPath` is supposed to be absolute.": "CONFIG_PATH_NOT_ABSOLUTE";
    readonly "No config file found for Comment Variables.": "CONFIG_FILE_NOT_FOUND";
    readonly "`configPath` is supposed to be a file.": "CONFIG_PATH_NOT_FILE";
    readonly "Config module could not get resolved. (Most probably due to fatal syntax.)": "CONFIG_MODULE_NOT_RESOLVED";
    readonly "The config could not pass pre-validation from zod.": "CONFIG_PRE_INVALID";
};
