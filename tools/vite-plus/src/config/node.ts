import { defineConfig } from "vite-plus";
import { jsBaseConfig } from "./js-base.ts";
import { jsLibConfig } from "./js-lib.ts";
import { mergeAllConfigs } from "./util/merge-all-configs.ts";

export const nodeConfig = () => {
  return mergeAllConfigs(
    jsBaseConfig(),
    jsLibConfig(),
    defineConfig({
      pack: {
        platform: "node",
      },
      test: {
        environment: "node",
      },
    }),
  );
};
