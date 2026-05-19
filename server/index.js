const app = require('./app');
const { port } = require('./config/server');
const prepareDatabase = require('./db/prepareDatabase');

prepareDatabase().then(() => {
  app.listen(port, () => {
    console.log(`Server started: http://localhost:${port}`);
  });
});
