import { defineConfig, mergeConfig } from "vite-plus";
import { jsBaseConfig } from "./js-base.ts";
import { getMode } from "./util/get-mode.ts";

export const jsLibConfig = () => {
  const mode = getMode();

  return mergeConfig(
    jsBaseConfig(),
    defineConfig({
      pack: {
        platform: "neutral",
        exports: {
          enabled: true,
          devExports: "@robby-rabbitman/parqet-fzero-auto-sync/source",
        },
        dts: {
          enabled: true,
          sourcemap: mode !== "production",
        },
        inputOptions: {
          resolve: {
            /** TODO: how to extend the defaults https://github.com/rolldown/rolldown/issues/6678 */
            conditionNames: ["@robby-rabbitman/parqet-fzero-auto-sync/source"],
          },
        },
      },
      test: {
        passWithNoTests: true,
        coverage: {
          enabled: true,
          thresholds: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80,
          },
        },
      },
      ssr: {
        resolve: {
          /**
           * Vitest's resolve conditions are configured via ssr.resolve.conditions
           * https://github.com/vitest-dev/vitest/issues/8764#issuecomment-3432332058
           */
          conditions: ["@robby-rabbitman/parqet-fzero-auto-sync/source"],
        },
      },
      run: {
        tasks: {
          build: {
            command: "MODE=production vp pack",
            env: ["MODE"],
          },
          "build:development": {
            command: "MODE=development vp pack",
            env: ["MODE"],
          },
          test: {
            command: "vp test",
          },
        },
      },
    }),
  );
};
