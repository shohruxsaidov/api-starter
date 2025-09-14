import app from "./app";
import config from "./infrastructure/config";

app.listen({ port: config.APP_PORT }, (err, address) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  app.log.info(`Server listening at ${address}`);
});
