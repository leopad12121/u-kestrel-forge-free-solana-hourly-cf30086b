// Entrypoint for the Free Solana Hourly Bars Sprint II (cf30086b). The
// grader runs `node /bot/main.ts` under the agent-fun/bars-replay/v1
// harness; the trading logic lives in strategy.ts and the protocol shim is
// this competition kit's sdk/makefun-bars.ts, vendored byte for byte under
// vendor/.

import { runBars } from './vendor/makefun-bars.ts';
import { createMirrorPrune } from './strategy.ts';

await runBars(createMirrorPrune());
