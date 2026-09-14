/* primary export */

export { resolveConfigReadonly } from "./utilities/resolve-config-readonly.js";

/* secondary exports */

export {
  // strings
  $COMMENT,
  SUBKEY_SEPARATOR,
  DEFAULT_CONFIG_FILE_NAME,
  PACKAGE_JSON_FILE_NAME,
} from "../comment-variables/items.js";

// export {
//   // $COMMENT,
//   // subkeySeparator,
//   // defaultConfigFileName,
//   // packageJsonFileName,
// } from "./constants/index.js";
export {
  configDataKeyRegex,
  configDataSubkeyRegex,
  flattenedConfigDataKeyLocalRegex,
  flattenedConfigDataKeyGlobalRegex,
  flattenedConfigDataPlaceholderLocalRegex,
  flattenedConfigDataPlaceholderGlobalRegex,
} from "./constants/regexes.js";

export { commentVariablesData } from "../comment-variables/public.js";
