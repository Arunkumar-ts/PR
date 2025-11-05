import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: process.env.API_NAME || 'My API',
      version: process.env.API_VERSION || '1.0.0',
    },
  },
  apis: ['src/controllers/**/*.ts'], // <== scan controller files with comments
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;