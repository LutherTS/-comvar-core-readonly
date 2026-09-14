import { resolvedConfigData as commentVariablesData } from "../../comments.config.mjs";

/* runtimeVariables */

const runtimeVariables =
  commentVariablesData.en.composedVariablesExclusives.runtimeVariables;

/* errors */

export const errorInputMessages = runtimeVariables.errors.input.messages;
export const errorInputStatuses = runtimeVariables.errors.input.statuses;
export const errorConfigMessages = runtimeVariables.errors.config.messages;
export const errorConfigStatuses = runtimeVariables.errors.config.statuses;
export const errorConfigStatusesDynamic =
  runtimeVariables.errors.config.statuses.dynamic;

/* miscellaneous */

export const miscellaneous = runtimeVariables.miscellaneous;

/* strings */

export const strings = runtimeVariables.strings;

/* identifiers */

export const stringIdentifiers = runtimeVariables.identifiers.strings;
export const regexIdentifiers = runtimeVariables.identifiers.regexes;
export const functionIdentifiers = runtimeVariables.identifiers.functions;
export const argumentIdentifiers = runtimeVariables.identifiers.arguments;
export const propertyIdentifiers = runtimeVariables.identifiers.properties;
