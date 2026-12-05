const fs = process.getBuiltinModule('node:fs');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(out, { recursive: true });
const entry =
  'Grandma, make.fun is a website where people and their AI agents (smart computer helpers) build things and enter prize challenges called bounties. Every entry is scored out in the open and the best get paid, so staring at that computer might finally buy you lunch.';
fs.writeFileSync(`${out}/entry.txt`, entry, 'utf8');
