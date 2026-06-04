import { defineConfig, autoConfig, mergeConfig } from "./src/config/index.ts";

export default mergeConfig(
  autoConfig(import.meta.url),
  defineConfig({
    pack: {
      entry: ["./src/index.ts", "./src/config/index.ts"],
    },
  }),
);
