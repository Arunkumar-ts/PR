import 'reflect-metadata';

import {loadEnvironmentConfigurations} from './configs/env.config';
loadEnvironmentConfigurations(); // loading all configurations initially.

import {logger} from './utils/console.logger';
import {corsConfigs} from './configs/cors.config';
import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './utils/swagger.config';
// import swaggerDocument from './docs/swagger-output.json';
import { attachControllers } from '@decorators/express';
import { HolidayController } from './controllers/holiday.controller';
import { DesignationController } from './controllers/designation.controller';
import { LeavetypeController } from './controllers/leavetype.controller';
import { LeavesubTypeController } from './controllers/leavesubtype.controller';
import { LeaveSessionController } from './controllers/leavesession.controller';
import { DataGeneratorController } from './controllers/datagenerator.controller';
import { EmployeeController } from './controllers/employee.controller';
import { LeaveController } from './controllers/leave.controller';
import { PayslipController } from './controllers/payslip.controller';
import { PayslipJob } from './jobs/payslip.job';

// import { enableOpenApi, getOpenApiDoc } from '@decorators/express-openapi';

logger.info("Server started on port", 3000);
logger.info("Initializing application...");
const app = express();

logger.info("Setting up CORS...");
app.use(cors(corsConfigs));
logger.success("CORS setup is finshed.");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
logger.success("Application initialized.");

/// ***********************(Routes)***************************//
/// Swagger route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/// Add your controllers below...
/// -------------------------------------

// app.get('/', (req: Request, res: Response) => {
//   res.send('Hello from Express bundled by Webpack!');
// });

// const apiSpec = createOpenAPIExpress(HolidayController);
// const apiRouter: Router = express.Router();

attachControllers(app, [
  HolidayController,
  DesignationController,
  LeavetypeController,
  LeavesubTypeController,
  LeaveSessionController,
  DataGeneratorController,
  EmployeeController,
  LeaveController,
  PayslipController
]);

// app.use('/v1/api', apiRouter);
// enableOpenApi(app);

// getOpenApiDoc().then((value) => {
//   console.log(value);
// });

/// ***********************(End Routes)***********************//

const payslipJob = new PayslipJob();
payslipJob.StartReconliation();
payslipJob.StartGenerate();
payslipJob.StartSendMail();


const PORT = process.env.PORT || 8880;
app.listen(PORT, () => {
    logger.info(`Server running at "http://localhost:${PORT}" ...`);
    logger.info(`Swagger API docs available at "http://localhost:${PORT}/api-docs" ...`);
});
