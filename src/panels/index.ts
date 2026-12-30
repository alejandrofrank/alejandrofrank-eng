// Projects displayed on the personal homepage, in presentation order.
import type { Panel } from "./types";
import { bakiano } from "./bakiano";
import { prover } from "./prover";

export const PANELS: Panel[] = [bakiano, prover];

export type { Panel, Env, Slot } from "./types";
