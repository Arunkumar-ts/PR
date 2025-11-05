import dotenv from 'dotenv';
import path from 'path';
import * as fileSystem from 'fs';
import {logger} from '../utils/console.logger';

export const loadEnvironmentConfigurations = (): void => {
  logger.info('Loading application configurations ...');
  const rootPath: string = path.resolve(__dirname, '..', '..');

  // Always load base .env first
  dotenv.config({ path: path.resolve(rootPath, '.env') });
  logger.info('Loaded default .env');

  // Then load environment-specific file (if NODE_ENV is set and file available)
  if (process.env.NODE_ENV) {
    const environmentFile: string = `.env.${process.env.NODE_ENV}`;
    const environmentFilePath: string = path.resolve(rootPath, environmentFile)

    if(fileSystem.existsSync(environmentFilePath)) {
        dotenv.config({
            path: environmentFilePath,
            override: true,
        });

        logger.info(`Loaded env overrides from: ${environmentFile}`);
    }
  }

  logger.success('Application configurations Loaded.');
};
