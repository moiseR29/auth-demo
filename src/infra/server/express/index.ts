import 'module-alias/register';
import config from 'config';
import { ExpressServer } from '@infra/server/express/ExpressServer';

export const main = async () => {
  const port = config.get('port');
  const server = ExpressServer.create();
  server.listen(port, () => console.log(`Server listening on port: ${port}`));
};

main();
