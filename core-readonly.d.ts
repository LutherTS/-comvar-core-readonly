import { SourceCode } from 'eslint';

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#_COMMENT
 */
export declare const $COMMENT: "$COMMENT";

/** @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA */
export declare const commentVariablesData: {
    readonly libraryKey: "_COMVAR_CORE_READONLY";
    readonly libraryVariations: {
        readonly EN: {
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT": "The absolute prefix for every single Comment Variables placeholder.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR": "The singular character that separates segments (or subkeys) in Comment Variables keys and placeholders.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME": "The default file name considered at the project's root directory for the Comment Variables config.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME": "Useful to watch in order to refresh the Comment Variables config for `libraries` every time the project's `package.json` is updated (but not when it's created or deleted).";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY": "Ensures config `data` keys should only include lowercase letters (`Ll`), uppercase letters (`Lu`), other letters (`Lo`), dash punctuation (`Pd`), connector punctuation (`Pc`), numbers (`N`), and whitespaces (`s`).";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY": "Same as `configDataKeyRegex` but without lowercase letters (`Ll`) replaced by uppercase letters (`Lu`), and without dash punctuation (`Pd`), connector punctuation (`Pc`), and whitespaces (`s`) replaced by underscores (`_`).";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL": "Same as `configDataSubkeyRegex` but with the `#` character that links each subkey together, ensuring the string is made of at least two subkeys since the first variant subkey is mandatory, while ensuring that the `#` character does not end the string. Also captures both the subkey prefix and the rest of the flattened key.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL": "Same as `flattenedConfigDataKeyLocalRegex` but globally, while removing the starting `^` and the ending `$`.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL": "Same as `flattenedConfigDataKeyLocalRegex` but taking the prefix `$COMMENT` and its `#` into consideration, with a single capture group for the entire flattened key.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL": "Same as `flattenedConfigDataPlaceholderLocalRegex` but globally, while removing the starting `^` and the ending `$`.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY": "Initially verifies, validates and resolves the config path to retrieve the config and provide its `libraries` key data.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH": "The absolute path of the config regardless of the manner through which it is provided. That being said, Comment Variables now requires a default `comments.config.js` at the project's root directory for both its `@comvar/cli` and its extensions for VS Code.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY": "The config and its `libraries` data, or lack thereof for the latter via `null`, inside a `{success: true}` object, at its `config` and `libraries` keys respectively, along with the flattened, non-null `libraryVariationKeys_libraryVariationValues` data for easier consumption. Also includes the `code` and the ESLint `SourceCode` of the config file, along with its lists of imported JSON files to be watched for changes. In case of an error, a `{success: false}` object is returned instead so that errors can be reused adequately on the CLI and in the extensions for VS Code.";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING": "CONFIG_PATH_NOT_STRING";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS": "CONFIG_PATH_NOT_DOT_JS";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE": "CONFIG_PATH_NOT_ABSOLUTE";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND": "CONFIG_FILE_NOT_FOUND";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE": "CONFIG_PATH_NOT_FILE";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE": "CONFIG_MODULE_NOT_RESOLVED";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD": "CONFIG_PRE_INVALID";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT": "CONFIG_NOT_OBJECT";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD": "LIBRARIES_INVALID";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD": "LIBRARIES_NOT_RECORD";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY": "LIBRARIES_EMPTY";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY": "LIBRARIES_NOT_SUBKEY_CONFORM";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS": "LIBRARIES_RECORD_NOT_RECORDS";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY": "LIBRARIES_RECORDS_EMPTY";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY": "LIBRARIES_NOT_KEY_CONFORM";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS": "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED": "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION": "MISPLACED_LIBRARY_VARIATION";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT": "$COMMENT";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR": "#";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME": "comments.config.js";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME": "package.json";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR": "SUBKEY_SEPARATOR";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME": "DEFAULT_CONFIG_FILE_NAME";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME": "PACKAGE_JSON_FILE_NAME";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX": "configDataKeyRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX": "configDataSubkeyRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX": "flattenedConfigDataKeyLocalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX": "flattenedConfigDataKeyGlobalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX": "flattenedConfigDataPlaceholderLocalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX": "flattenedConfigDataPlaceholderGlobalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY": "resolveConfigReadonly";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CONFIGPATH": "configPath";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#LIBRARIES": "libraries";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SAMEREFERENCE": "sameReference";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES": "Comment Variables";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#_COMMENT": "$COMMENT";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#RESOLVECONFIGREADONLY": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#CONFIGDATAKEYREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#CONFIGDATASUBKEYREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAKEYLOCALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#_COMMENT": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#SUBKEY_SEPARATOR": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#DEFAULT_CONFIG_FILE_NAME": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#PACKAGE_JSON_FILE_NAME": "";
        };
        readonly FR: {
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT": "Le préfixe absolu de tout et chaque substitut Comment Variables.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR": "Le caractère singulier qui sépare les segments (ou sous-clés) de clés et substituts Comment Variables.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME": "Le nom de fichier considéré par défaut au dossier racine du projet pour la config de Comment Variables.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME": "Particulièrement utile à surveiller afin de rafraîchir la config Comment Variables pour ses `libraries` à chaque fois que le `package.json` du projet est mis à jour (ignorant créations et suppressions).";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY": "S'assure que les clés `data` de la config ne doivent inclure que des lettres minuscules (`Ll`), lettres majuscules (`Lu`), d'autres lettres (`Lo`), de la ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`), des chiffres (`N`) et des caractères d'espacement (`s`).";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY": "Pareil que `configDataKeyRegex` mais sans les lettres minuscules (`Ll`) remplacées par des lettres majuscules (`Lu`), et sans ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`) et caractères d'espacement (`s`) remplacés par des tirets bas (`_`).";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL": "Pareil que `configDataSubkeyRegex` mais avec le caractère `#` qui connecte les sous-clés les unes aux autres, s'assurant que la chaîne de caractères comprenne au moins deux sous-clés puisque la première attribuée au variant est obligatoire, tout en s'assurant que le caractère `#` ne termine pas la chaîne de caractères. Capture aussi tant la sous-clé préfixe que le reste de la clé aplatie.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL": "Pareil que `flattenedConfigDataKeyLocalRegex` mais global, tout en enlevant le `^` du début et le `$` de la fin.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL": "Pareil que `flattenedConfigDataKeyLocalRegex` mais prenant en compte le préfixe `$COMMENT` et son caractère `#`, avec un groupe de capture unique pour la clé aplatie tout entière.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL": "Pareil que `flattenedConfigDataPlaceholderLocalRegex` mais global, tout en enlevant le `^` du début et le `$` de la fin.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY": "Vérifie, valide et résout de façon initiale le chemin de la config pour en obtenir la config et en fournir les données de sa clé `libraries`.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH": "Le chemin absolu de la config qu'importe la manière dont il est fourni. Cela dit, Comment Variables requiert désormais par défaut un fichier `comments.config.js` au dossier racine du projet en cours, tant pour sa `@comvar/cli` que pour ses extensions pour VS Code.";
            readonly "_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY": "La config et ses données `libraries`, ou leur absence pour ces dernières via `null`, dans un objet `{success: true}` à ses clés `config` et `libraries` respectivement, avec aussi `libraryVariationKeys_libraryVariationValues` : une version aplatie et non-nulle de `libraries` pour en faciliter l'usage. Inclut aussi le `code` et le `SourceCode` ESLint du fichier de config, avec les listes de ses fichiers JSON importés pour en observer les changements. En cas d'erreur, un objet `{success: false}` est retourné à la place de sorte que les erreurs puissent être réutilisées de façons adéquates dans l'outil ligne de commande et dans les extensions pour VS Code.";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES": "Comment Variables";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING": "CONFIG_PATH_NOT_STRING";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS": "CONFIG_PATH_NOT_DOT_JS";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE": "CONFIG_PATH_NOT_ABSOLUTE";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND": "CONFIG_FILE_NOT_FOUND";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE": "CONFIG_PATH_NOT_FILE";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE": "CONFIG_MODULE_NOT_RESOLVED";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD": "CONFIG_PRE_INVALID";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT": "CONFIG_NOT_OBJECT";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD": "LIBRARIES_INVALID";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD": "LIBRARIES_NOT_RECORD";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY": "LIBRARIES_EMPTY";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY": "LIBRARIES_NOT_SUBKEY_CONFORM";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS": "LIBRARIES_RECORD_NOT_RECORDS";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY": "LIBRARIES_RECORDS_EMPTY";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY": "LIBRARIES_NOT_KEY_CONFORM";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS": "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED": "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION": "MISPLACED_LIBRARY_VARIATION";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT": "$COMMENT";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR": "#";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME": "comments.config.js";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME": "package.json";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#_COMMENT": "$COMMENT";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#SUBKEYSEPARATOR": "SUBKEY_SEPARATOR";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#DEFAULTCONFIGFILENAME": "DEFAULT_CONFIG_FILE_NAME";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#PACKAGEJSONFILENAME": "PACKAGE_JSON_FILE_NAME";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX": "configDataKeyRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX": "configDataSubkeyRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX": "flattenedConfigDataKeyLocalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYGLOBALREGEX": "flattenedConfigDataKeyGlobalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX": "flattenedConfigDataPlaceholderLocalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX": "flattenedConfigDataPlaceholderGlobalRegex";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#RESOLVECONFIGREADONLY": "resolveConfigReadonly";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#CONFIGPATH": "configPath";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#LIBRARIES": "libraries";
            readonly "_COMVAR_CORE_READONLY#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SAMEREFERENCE": "sameReference";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#RESOLVEDPUBLICDATA": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#RESOLVECONFIGREADONLY": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#CONFIGDATAKEYREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#CONFIGDATASUBKEYREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAKEYLOCALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#_COMMENT": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#SUBKEY_SEPARATOR": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#DEFAULT_CONFIG_FILE_NAME": "";
            readonly "_COMVAR_CORE_READONLY#PUBLIC#PACKAGE_JSON_FILE_NAME": "";
        };
    };
};

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY
 *
 * @example
 * `config data-key`
 *
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#CONFIGDATAKEYREGEX
 */
export declare const configDataKeyRegex: RegExp;

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY
 *
 * @example
 * `CONFIG_DATA_SUBKEY`
 *
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#CONFIGDATASUBKEYREGEX
 */
export declare const configDataSubkeyRegex: RegExp;

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#DEFAULT_CONFIG_FILE_NAME
 */
export declare const DEFAULT_CONFIG_FILE_NAME: "comments.config.js";

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL
 *
 * @example
 * `FLATTENED#CONFIG#DATA#KEY`, `FLATTENED`, `CONFIG#DATA#KEY`
 *
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBALREGEX
 */
export declare const flattenedConfigDataKeyGlobalRegex: RegExp;

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL
 *
 * @example
 * `FLATTENED#CONFIG#DATA#KEY`, `FLATTENED`, `CONFIG#DATA#KEY`
 *
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAKEYLOCALREGEX
 */
export declare const flattenedConfigDataKeyLocalRegex: RegExp;

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL
 *
 * @example
 * `$COMMENT#FLATTENED#CONFIG#DATA#PLACEHOLDER#LOCAL#REGEX`, `FLATTENED#CONFIG#DATA#PLACEHOLDER#LOCAL#REGEX`
 *
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBALREGEX
 */
export declare const flattenedConfigDataPlaceholderGlobalRegex: RegExp;

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL
 *
 * @example
 * `$COMMENT#FLATTENED#CONFIG#DATA#PLACEHOLDER#LOCAL#REGEX`, `FLATTENED#CONFIG#DATA#PLACEHOLDER#LOCAL#REGEX`
 *
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX
 */
export declare const flattenedConfigDataPlaceholderLocalRegex: RegExp;

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#PACKAGE_JSON_FILE_NAME
 */
export declare const PACKAGE_JSON_FILE_NAME: "package.json";

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY
 *
 * @param configPath - $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH
 * @returns $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY
 *
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#RESOLVECONFIGREADONLY
 */
export declare const resolveConfigReadonly: (configPath: string) => Promise<{
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. Config module could not get resolved. (Most probably due to fatal syntax.)";
        readonly status: "CONFIG_MODULE_NOT_RESOLVED";
    }];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. No config file found for Comment Variables.";
        readonly status: "CONFIG_FILE_NOT_FOUND";
    }];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. `configPath` is supposed to be a file.";
        readonly status: "CONFIG_PATH_NOT_FILE";
    }];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. `configPath` is supposed to be a string.";
        readonly status: "CONFIG_PATH_NOT_STRING";
    }];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. `configPath` is supposed to be absolute.";
        readonly status: "CONFIG_PATH_NOT_ABSOLUTE";
    }];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. `configPath` is supposed to be strictly JavaScript (`.js` only).";
        readonly status: "CONFIG_PATH_NOT_DOT_JS";
    }];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: `ERROR. Library variation key ${string} does not start with its assigned library key (${string}#), which suggests its library variation has been misplaced.`;
        readonly status: "MISPLACED_LIBRARY_VARIATION";
    }];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. The config could not pass pre-validation from zod.";
        readonly status: "CONFIG_PRE_INVALID";
    }, ...({
        readonly type: "error";
        readonly message: "Invalid config format. The config must only be default-exported as an object.";
        readonly status: "CONFIG_NOT_OBJECT";
    } | {
        readonly type: "error";
        readonly message: "The error encountered is not standardized.";
        readonly status: "ERROR_NOT_STANDARDIZED";
    })[]];
} | {
    readonly success: false;
    readonly errors: readonly [{
        readonly type: "error";
        readonly message: "ERROR. The config's `libraries` key's value could not pass validation from zod.";
        readonly status: "LIBRARIES_INVALID";
    }, ...({
        readonly type: "error";
        readonly message: "The config `libraries` key's record has one or more keys that do not conform with the Comment Variables subkey (`COMMENTVARIABLES_SUBKEY`) format. This cannot happen when using a `libraryKey` obtained from a conform external library's resolved public Comment Variables data." | "The config `libraries` key's record must not be empty." | "The config `libraries` key's record's records must not be empty." | "The config `libraries` key's record's records' keys include one or more keys that do not conform with the Comment Variables key (`COMMENTVARIABLES#KEY`) format. This cannot happen when using a library variation `libraryVariations.<normalizedVariant>` obtained from a conform external library's resolved public Comment Variables data." | "The config `libraries` key's record's records' values cannot be empty trimmed." | "The config `libraries` key's record's records' values must only be strings (representing the actual values of the external libraries' Comment Variables keys these strings are paired with)." | "The config `libraries` key's record's values must only be records as well (representing Comment Variables keys from external libraries paired with their actual values)." | "The config `libraries` key's value, if provided, should only be a record (representing library keys paired with their selected variations).";
        readonly status: "LIBRARIES_EMPTY" | "LIBRARIES_NOT_KEY_CONFORM" | "LIBRARIES_NOT_RECORD" | "LIBRARIES_NOT_SUBKEY_CONFORM" | "LIBRARIES_RECORDS_EMPTY" | "LIBRARIES_RECORD_NOT_RECORDS" | "LIBRARIES_RECORD_RECORDS_VALUES_EMPTY_TRIMMED" | "LIBRARIES_RECORD_RECORDS_VALUES_NOT_STRINGS";
    } | {
        readonly type: "error";
        readonly message: "The error encountered is not standardized.";
        readonly status: "ERROR_NOT_STANDARDIZED";
    })[]];
} | {
    readonly success: true;
    readonly config: Record<string, unknown>;
    readonly libraries: Record<string, Record<string, string>> | null;
    readonly libraryVariationKeys_libraryVariationValues: Map<string, string>;
    readonly code: string;
    readonly sourceCode: SourceCode;
    readonly userlandJsonImports__Absolute: Set<string>;
    readonly userlandJsonImports__Relative: Set<string>;
    readonly sameReference: boolean;
}>;

/**
 * $COMMENT#_COMVAR_CORE_READONLY#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR
 * @public $COMMENT#_COMVAR_CORE_READONLY#PUBLIC#SUBKEY_SEPARATOR
 */
export declare const SUBKEY_SEPARATOR: "#";

export { }
