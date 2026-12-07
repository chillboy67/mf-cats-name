// Entry for make.fun: Your Cat's Name and Why It's Called That.
// One line, at most 280 characters: the cat's name, and why it is
// called that — the actual name and the actual story behind it.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Miso, because the day I brought her home she marched straight to the kitchen, sat on the rice cooker, and claimed the warmest spot in the house like she'd signed the lease.");

// One line, 172 characters — the name, and the story in one stroke: she
// picked the kitchen, the warmest spot, and the house, in that order.
// The name and its story are the entry: nothing else is written to /output.
