import swaggerAutogen from 'swagger-autogen';
import {loadEnvironmentConfigurations} from '../configs/env.config';
import path from 'path';
import * as fileSystem from 'fs';
import {logger} from './console.logger'


loadEnvironmentConfigurations(); // loading all configurations initially.

// Swagger doc definition
const documentDefinition: any = {
  info: {
    title: process.env.API_NAME || 'My API',
    description: process.env.API_DESC || 'Auto-generated docs',
    version: process.env.API_VERSION || '1.0.0',
  },
  host: `localhost:${process.env.PORT || 8880}`,
  schemes: ['http'],
};

// File paths
const docsDirectory: string = path.resolve(__dirname, '../docs');
const outputFile: string = path.resolve(docsDirectory, 'swagger-output.json');
const endpointsFiles: string[] = ['../server.ts'];

// Ensure the /docs directory exists
if (!fileSystem.existsSync(docsDirectory)) {
  fileSystem.mkdirSync(docsDirectory, { recursive: true });
  logger.info(`Created directory: ${docsDirectory}`);
}

// Generate the Swagger documentation
swaggerAutogen()(outputFile, endpointsFiles, documentDefinition);