import { app } from "./app";
import { env } from "./config/env";

const bootstrap = async () => {
  app.listen(env.PORT, (err) => {
    if (err) {
      console.error("Error occurred while starting the server:", err);
      process.exit(1); // Exit the process with an error code
    } else {
      console.log(`Server is running on port: http://localhost:${env.PORT}`);
    }
  });
};

bootstrap();
