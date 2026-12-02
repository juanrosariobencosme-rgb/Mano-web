import serverless from 'serverless-http';
import { createApp } from '../../server';

const handlerPromise = createApp({ serveFrontend: false }).then((app) =>
  serverless(app, { basePath: '/.netlify/functions/api' })
);

export async function handler(event: object, context: object) {
  const handle = await handlerPromise;
  return handle(event, context);
}
