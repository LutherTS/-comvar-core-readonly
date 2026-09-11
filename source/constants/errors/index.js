import {
  ERROR_NOT_STANDARDIZED_MESSAGE,
  ERROR_NOT_STANDARDIZED_STATUS,
} from "@lutherts/error-handling";

import { inputStaticErrorMessages_errorStatuses } from "./input/index.js";
import { configStaticErrorMessages_errorStatuses } from "./config/index.js";

/* error messages to error statuses */

export const allStaticErrorMessages_errorStatuses = Object.freeze({
  [ERROR_NOT_STANDARDIZED_MESSAGE]: ERROR_NOT_STANDARDIZED_STATUS,
  ...configStaticErrorMessages_errorStatuses,
  ...inputStaticErrorMessages_errorStatuses,
});

/* dynamic statuses */

export const MISPLACED_LIBRARY_VARIATION = "MISPLACED_LIBRARY_VARIATION";
