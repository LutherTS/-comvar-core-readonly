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

export type ResolveConfigReadonly = typeof resolveConfigReadonly;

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

export type ConfigDataKeyRegex = typeof configDataKeyRegex;

export type ConfigDataSubkeyRegex = typeof configDataSubkeyRegex;

export type FlattenedConfigDataKeyLocalRegex =
  typeof flattenedConfigDataKeyLocalRegex;

export type FlattenedConfigDataKeyGlobalRegex =
  typeof flattenedConfigDataKeyGlobalRegex;

export type FlattenedConfigDataPlaceholderLocalRegex =
  typeof flattenedConfigDataPlaceholderLocalRegex;

export type FlattenedConfigDataPlaceholderGlobalRegex =
  typeof flattenedConfigDataPlaceholderGlobalRegex;

export type ConfigModule = {
  default: unknown;
  code: string;
};

export type Config = Record<string, unknown>;
