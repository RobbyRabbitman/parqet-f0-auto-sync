import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    /** Format all staged files */
    "*": "vp fmt",
  },
  fmt: {
    jsdoc: true,
  },
  run: {
    cache: true,
    tasks: {
      clean: {
        command: "git clean -dfX && vp i",
        cache: false,
      },
      ready: {
        command: "vp fmt --check && vp run -r build && vp run -r lint && vp run -r test",
      },
    },
  },
});
