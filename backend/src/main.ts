import 'reflect-metadata';
import { createConnection } from 'typeorm';
import { App } from './app';
import * as express from 'express';
import bodyParser from 'body-parser';
import orm from '../ormconfig.json';

async function bootstrap() {
  await createConnection(orm);
  const app = express();
  app.use(bodyParser.json());
  app.use('/api', App);
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log('Backend running on port', port));
}
bootstrap();
