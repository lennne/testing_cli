import {Command} from 'commander';
import chalk from 'chalk';

const program = new Command();

program
    .name('my-cli')
    .description('A CLI testing chalk and commander')
    .version('1.0.0');

program.command('greet')
    .description('Say a colorful hello')
    .action(() => {
        console.log(chalk.green('Hello from CLI'));
    });

export default program;