import { createSwaggerSpec } from 'next-swagger-doc';

export const getApiDocs = async () => {
  const spec = createSwaggerSpec({
    apiFolder: 'src/app/api', // Emplacement de tes APIs
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'WeekPlanner API',
        version: '1.0.0',
      },
    },
  });
  return spec;
};