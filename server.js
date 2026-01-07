import { createRequestHandler } from "@react-router/express";
import express from "express";
import apiRouter from "./server/router/api.routes.js";

const app = express();
app.use('/api',apiRouter)

//app.use(express.static("build/client"));

if (process.env.NODE_ENV === "production") {
  app.use(express.static("build/client"));
  app.use(
    createRequestHandler({
      build: await import("./build/server/index.js"),
    }),
  );
  console.log("production");
  
} else {
  const viteDevServer = await import("vite").then((vite) =>
    vite.createServer({
      server: { middlewareMode: true },
    }),
  );
  app.use(viteDevServer.middlewares);
  app.use(
    createRequestHandler({
      build: () =>
        viteDevServer.ssrLoadModule(
          "virtual:react-router/server-build",
        ),
    }),
  );
  
    console.log("development");

}
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log("App listening on http://localhost:",PORT);
});
