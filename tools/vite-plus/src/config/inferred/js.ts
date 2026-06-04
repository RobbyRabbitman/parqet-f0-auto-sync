import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { debugConfig } from "../util/config-debug.ts";
import { readTsConfigFile } from "../util/read-json-file.ts";
import { jsLibConfig } from "../js-lib.ts";

interface InferJsConfigOptions {
  projectRoot: string;
}

const JS_TS_CONFIG_EXTENDS =
  "@robby-rabbitman/parqet-fzero-auto-sync-tools-typescript/config/js.json";

export function inferJsConfig(options: InferJsConfigOptions) {
  const { projectRoot } = options;

  const tsConfigBuildFileName = "tsconfig.build.json";
  const tsConfigBuildFilePath = join(projectRoot, tsConfigBuildFileName);
  const isTsConfigBuildPresent =
    existsSync(tsConfigBuildFilePath) && statSync(tsConfigBuildFilePath).isFile();

  const tsConfigProjectRootFileName = "tsconfig.json";
  const tsConfigProjectRootFilePath = join(projectRoot, tsConfigProjectRootFileName);
  const isTsConfigProjectRootPresent =
    existsSync(tsConfigProjectRootFilePath) && statSync(tsConfigProjectRootFilePath).isFile();

  if (isTsConfigBuildPresent) {
    const tsConfigBuild = readTsConfigFile(tsConfigBuildFilePath);

    if (tsConfigBuild.raw.extends === JS_TS_CONFIG_EXTENDS) {
      debugConfig(
        `Inferred 'jsConfig' due to extends '${JS_TS_CONFIG_EXTENDS}' in ${tsConfigBuildFileName}`,
      );

      return jsLibConfig();
    }
  } else if (isTsConfigProjectRootPresent) {
    const tsConfigProjectRoot = readTsConfigFile(tsConfigProjectRootFilePath);

    if (tsConfigProjectRoot.raw.extends === JS_TS_CONFIG_EXTENDS) {
      debugConfig(
        `Inferred 'jsConfig' due to extends '${JS_TS_CONFIG_EXTENDS}' in ${tsConfigProjectRootFileName} and no ${tsConfigBuildFileName} present`,
      );

      return jsLibConfig();
    }
  }

  return;
}
