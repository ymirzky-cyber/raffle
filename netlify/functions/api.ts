import serverless from 'serverless-http';
import app from '../../api-app';

const expressHandler = serverless(app);

// Netlify rewrites /api/* to this function. Normalise the path so Express
// sees the same /api/... routes it uses locally.
export const handler = async (event: any, context: any) => {
  let p: string = event.path || '/';
  p = p.replace(/^\/\.netlify\/functions\/api/, '');
  if (!p.startsWith('/api')) p = '/api' + (p.startsWith('/') ? p : '/' + p);
  event.path = p;
  return expressHandler(event, context);
};
