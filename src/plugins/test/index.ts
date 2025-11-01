import type { ModulePlugin } from "../types.js";
import routes from "./routes.js";

export const TestPlugin: ModulePlugin = {
  name: "test",
  version: "0.1.0",
  description: "Auto-generated plugin 'test'.",
  async init(app, _context) {
    app.use("/test", routes);
  },
};

export default TestPlugin;

export * from "./service.js";
export * from "./types.js";
