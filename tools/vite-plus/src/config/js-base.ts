import { defineConfig } from "vite-plus";

export const jsBaseConfig = () =>
  defineConfig({
    fmt: {
      jsdoc: true,
    },
    lint: {
      options: {
        typeAware: true,
        typeCheck: true,
        denyWarnings: true,
        reportUnusedDisableDirectives: "deny",
      },
    },
    run: {
      tasks: {
        fmt: {
          command: "vp fmt",
        },
        lint: {
          command: "",
          dependsOn: ["lint-oxlint"],
        },
        "lint-oxlint": {
          command: "vp lint",
        },
      },
    },
  });
