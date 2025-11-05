import chalk from "chalk";

export const logger = {
  info: (...msg: any[]) => console.log(chalk.bgCyan.white.bold("[INFO]"), ...msg),
  success: (...msg: any[]) => console.log(chalk.bgGreen.white.bold("[SUCCESS]"), ...msg),
  warn: (...msg: any[]) => console.log(chalk.bgYellow.red.bold("[WARN]"), ...msg),
  error: (...msg: any[]) => console.log(chalk.bgRed.white.bold("[ERROR]"), ...msg),
};
