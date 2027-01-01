import app from "./app";
import config from "./config";

// On Vercel the exported app is the request handler; locally we listen on a port.
if (!process.env.VERCEL) {
  app.listen(config.port, () => {
    console.log(`The express server is running on PORT: ${config.port}`);
  });
}

export default app;
