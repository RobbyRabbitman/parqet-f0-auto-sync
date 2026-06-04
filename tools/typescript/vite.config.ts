import { nodeConfig, defineConfig, mergeConfig } from "../vite-plus/src/config/index.ts";

export default mergeConfig(
  nodeConfig(),
  defineConfig({
    pack: {
      copy: [
        {
          from: "src/config/*.json",
          to: "dist/config",
        },
      ],
      exports: {
        customExports: {
          "./config/*.json": "./dist/config/*.json",
        },
      },
    },
  }),
);
