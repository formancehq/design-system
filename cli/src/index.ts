import { Command } from 'commander';

import { version } from '../package.json';
import { addCommand } from './commands/add.js';
import { initCommand } from './commands/init.js';
import { listCommand } from './commands/list.js';

const program = new Command()
  .name('formance-ds')
  .description('CLI for installing Formance design system components.')
  .version(version);

program.addCommand(initCommand);
program.addCommand(addCommand);
program.addCommand(listCommand);

program.parseAsync(process.argv).catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
