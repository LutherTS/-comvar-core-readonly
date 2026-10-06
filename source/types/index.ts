import type {
  resolveConfigReadonly,
  $COMMENT,
  SUBKEY_SEPARATOR,
  DEFAULT_CONFIG_FILE_NAME,
  PACKAGE_JSON_FILE_NAME,
  configDataKeyRegex,
  configDataSubkeyRegex,
  flattenedConfigDataKeyLocalRegex,
  flattenedConfigDataKeyGlobalRegex,
  flattenedConfigDataPlaceholderLocalRegex,
  flattenedConfigDataPlaceholderGlobalRegex,
} from "../library/index.js";

import type { allStaticErrorMessages_errorStatuses } from "../constants/errors/index.js";
import type {
  configPreStaticErrorMessages,
  configPreStaticErrorStatuses,
} from "../constants/errors/input/index.js";
import type {
  librariesStaticErrorMessages,
  librariesStaticErrorStatuses,
} from "../constants/errors/config/index.js";

export type ResolveConfigReadonlyType = typeof resolveConfigReadonly;

export type ResolveConfigReadonlyReturnType = ReturnType<
  typeof resolveConfigReadonly
>;

export type AllStaticErrorMessages_ErrorStatuses__Key =
  keyof typeof allStaticErrorMessages_errorStatuses;

export type ConfigPreStaticErrorMessage =
  (typeof configPreStaticErrorMessages)[number];

export type ConfigPreStaticErrorStatus =
  (typeof configPreStaticErrorStatuses)[number];

export type LibrariesStaticErrorMessage =
  (typeof librariesStaticErrorMessages)[number];

export type LibrariesStaticErrorStatus =
  (typeof librariesStaticErrorStatuses)[number];

export type $COMMENT__Type = typeof $COMMENT;

export type SubkeySeparator = typeof SUBKEY_SEPARATOR;

export type DefaultConfigFileName = typeof DEFAULT_CONFIG_FILE_NAME;

export type PackageJsonFileName = typeof PACKAGE_JSON_FILE_NAME;

export type ConfigDataKeyRegexType = typeof configDataKeyRegex;

export type ConfigDataSubkeyRegexType = typeof configDataSubkeyRegex;

export type FlattenedConfigDataKeyLocalRegexType =
  typeof flattenedConfigDataKeyLocalRegex;

export type FlattenedConfigDataKeyGlobalRegexType =
  typeof flattenedConfigDataKeyGlobalRegex;

export type FlattenedConfigDataPlaceholderLocalRegexType =
  typeof flattenedConfigDataPlaceholderLocalRegex;

export type FlattenedConfigDataPlaceholderGlobalRegexType =
  typeof flattenedConfigDataPlaceholderGlobalRegex;

export type ConfigModule = {
  default: unknown;
  code: string;
};

export type Config = Record<string, unknown>;
