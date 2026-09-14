/* data */

export const frData = /** @type {const} */ ({
  tsDoc: {
    src: {
      comvar: {
        items: {
          public: {
            // strings
            _COMMENT:
              "Le préfixe absolu de tout et chaque substitut $COMMENT#EN#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES." /* variations: $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT / core: $COMMENT#FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#_COMMENT */,
            SUBKEY_SEPARATOR:
              "Le caractère singulier qui sépare les segments (ou sous-clés) de clés et substituts Comment Variables." /* variations: $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR / core: $COMMENT#FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#SUBKEY_SEPARATOR */,
            DEFAULT_CONFIG_FILE_NAME:
              "Le nom de fichier considéré par défaut au dossier racine du projet pour la config de $COMMENT#EN#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES." /* variations: $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME / core: $COMMENT#FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#DEFAULT_CONFIG_FILE_NAME */,
            PACKAGE_JSON_FILE_NAME:
              "Particulièrement utile à surveiller afin de rafraîchir la config Comment Variables pour ses `libraries` à chaque fois que le `package.json` du projet est mis à jour (ignorant créations et suppressions)." /* variations: $COMMENT#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME / core: $COMMENT#FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#PACKAGE_JSON_FILE_NAME */,
          },
        },
      },
      lib: {
        consts: {
          public: {},
          regexes: {
            public: {
              configDataKey:
                "S'assure que les clés `data` de la config ne doivent inclure que des lettres minuscules (`Ll`), lettres majuscules (`Lu`), d'autres lettres (`Lo`), de la ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`), des chiffres (`N`) et des caractères d'espacement (`s`)." /* variations: $COMMENT#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY / core: $COMMENT#FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATAKEY */,
              configDataSubkey:
                "Pareil que `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#CONFIGDATAKEYREGEX` mais sans les lettres minuscules (`Ll`) remplacées par des lettres majuscules (`Lu`), et sans ponctuation tiret (`Pd`), ponctuation connecteur (`Pc`) et caractères d'espacement (`s`) remplacés par des tirets bas (`_`)." /* variations: $COMMENT#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY / core: $COMMENT#FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#CONFIGDATASUBKEY */,
              flattenedConfigDataKeyLocal:
                "Pareil que `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#CONFIGDATASUBKEYREGEX` mais avec le caractère `#` qui connecte les sous-clés les unes aux autres, s'assurant que la chaîne de caractères comprenne au moins deux sous-clés puisque la première attribuée au variant est obligatoire, tout en s'assurant que le caractère `#` ne termine pas la chaîne de caractères. Capture aussi tant la sous-clé préfixe que le reste de la clé aplatie." /* variations: $COMMENT#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL / core: $COMMENT#FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYLOCAL */,
              flattenedConfigDataKeyGlobal:
                "Pareil que `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX` mais global, tout en enlevant le `^` du début et le `$` de la fin." /* variations: $COMMENT#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL / core: $COMMENT#FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAKEYGLOBAL */,
              flattenedConfigDataPlaceholderLocal:
                "Pareil que `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAKEYLOCALREGEX` mais prenant en compte le préfixe `$COMMENT#EN#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT` et son caractère `#`, avec un groupe de capture unique pour la clé aplatie tout entière." /* variations: $COMMENT#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL / core: $COMMENT#FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERLOCAL */,
              flattenedConfigDataPlaceholderGlobal:
                "Pareil que `$COMMENT#EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#REGEXES#FLATTENEDCONFIGDATAPLACEHOLDERLOCALREGEX` mais global, tout en enlevant le `^` du début et le `$` de la fin." /* variations: $COMMENT#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL / core: $COMMENT#FR#TSDOC#SRC#LIB#CONSTS#REGEXES#PUBLIC#FLATTENEDCONFIGDATAPLACEHOLDERGLOBAL */,
            },
          },
        },
        defs: {
          utils: {
            public: {
              resolveConfigReadonly:
                "Vérifie, valide et résout de façon initiale le chemin de la config pour en obtenir la config et en fournir les données de sa clé `libraries`." /* variations: $COMMENT#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY / core: $COMMENT#FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#RESOLVECONFIGREADONLY */,
            },
          },
        },
        params: {
          utils: {
            public: {
              configPath:
                "Le chemin absolu de la config qu'importe la manière dont il est fourni. Cela dit, $COMMENT#EN#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES requiert désormais par défaut un fichier `$COMMENT#EN#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME` au dossier racine du projet en cours, tant pour sa `@comvar/cli` que pour ses extensions pour VS Code." /* variations: $COMMENT#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH / core: $COMMENT#FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#CONFIGPATH */,
            },
          },
        },
        returns: {
          utils: {
            public: {
              resolveConfigReadonly:
                "La config et ses données `libraries`, ou leur absence pour ces dernières via `null`, dans un objet `{success: true}` à ses clés `config` et `libraries` respectivement, avec aussi `libraryVariationKeys_libraryVariationValues` : une version aplatie et non-nulle de `libraries` pour en faciliter l'usage. Inclut aussi le `code` et le `SourceCode` ESLint du fichier de config, avec les listes de ses fichiers JSON importés pour en observer les changements. En cas d'erreur, un objet `{success: false}` est retourné à la place de sorte que les erreurs puissent être réutilisées de façons adéquates dans l'outil ligne de commande et dans les extensions pour VS Code." /* variations: $COMMENT#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY / core: $COMMENT#FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#RESOLVECONFIGREADONLY */,
            },
          },
        },
      },
    },
  },

  sharedVariables: {
    words: {},
    phrases: {
      commentVariables:
        "EN#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES" /* variations: $COMMENT#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES / core: $COMMENT#FR#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES */,
    },

    wordsAndPhrases: {
      public: {
        words: {},
        phrases: {
          commentVariables:
            "EN#SHAREDVARIABLES#PHRASES#COMMENTVARIABLES" /* variations: $COMMENT#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES / core: $COMMENT#FR#SHAREDVARIABLES#WORDSANDPHRASES#PUBLIC#PHRASES#COMMENTVARIABLES */,
        },
      },
    },

    public: {
      errors: {
        input: {
          statuses: {
            configPathSupposedToBeString:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBESTRING */,
            configPathSupposedToBeDotJs:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEDOTJS */,
            configPathSupposedToBeAbsolute:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEABSOLUTE */,
            noConfigFileFound:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#NOCONFIGFILEFOUND */,
            configPathSupposedToBeFile:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGPATHSUPPOSEDTOBEFILE */,
            configModuleCouldntResolve:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMODULECOULDNTRESOLVE */,
            configCouldntPreZod:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGCOULDNTPREZOD */,
            configMustBeObject:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#INPUT#STATUSES#CONFIGMUSTBEOBJECT */,
          },
        },
        config: {
          statuses: {
            librariesCouldntZod:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESCOULDNTZOD */,
            librariesShouldBeRecord:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESSHOULDBERECORD */,
            librariesMustNotBeEmpty:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTNOTBEEMPTY */,
            librariesMustSubKey:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTSUBKEY */,
            librariesRecordMustBeRecords:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDMUSTBERECORDS */,
            librariesRecordsMustNotBeEmpty:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESRECORDSMUSTNOTBEEMPTY */,
            librariesMustKey:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESMUSTKEY */,
            librariesValuesMustBeStrings:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESMUSTBESTRINGS */,
            librariesValuesCannotBeEmptyTrimmed:
              "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#LIBRARIESVALUESCANNOTBEEMPTYTRIMMED */,
            dynamic: {
              MISPLACED_LIBRARY_VARIATION:
                "EN#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#ERRORS#CONFIG#STATUSES#DYNAMIC#MISPLACED_LIBRARY_VARIATION */,
            },
          },
        },
      },
      strings: {
        _COMMENT:
          "EN#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#STRINGS#_COMMENT */,
        subkeySeparator:
          "EN#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR / core: $COMMENT#EN#SHAREDVARIABLES#PUBLIC#STRINGS#SUBKEYSEPARATOR */,
        defaultConfigFileName:
          "EN#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#STRINGS#DEFAULTCONFIGFILENAME */,
        packageJsonFileName:
          "EN#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME" /* variations: $COMMENT#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME / core: $COMMENT#FR#SHAREDVARIABLES#PUBLIC#STRINGS#PACKAGEJSONFILENAME */,
      },
    },

    notRuntimeVariables: {
      public: {},
    },
  },
});

/* manual composedVariablesExclusives */

export const frComposedVariablesExclusives = /** @type {const} */ ([]);
