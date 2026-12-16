import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Subject options: 1) [First name], quick idea for [Company] 2) How [similar company] cut [pain] by [result] 3) Worth a look, [First name]?
Hi [First name] — saw [Company] is [specific trigger: hiring/expanding/launching X]. Teams like yours usually lose [hours/dollars] to [pain] right after that.
We help [role] teams fix it with [product]: [one concrete outcome, e.g. "reply rates up 2x in 30 days, no new headcount"].
Open to a 15-minute look at how it would work for [Company]? If not, I'll close the loop.
— [Your name], [Title]
P.S. Happy to send the 2-page breakdown instead — just reply "send".
Follow-up (day 4): [First name], floating this up — [similar company] started with one team and saw [result] in [timeframe]. Want the same playbook for [Company], or should I check back next quarter?`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
