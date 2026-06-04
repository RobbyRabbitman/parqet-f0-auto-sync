import { nodeConfig } from "../node.ts";
import { join } from "node:path";
import ts from "typescript";
import { readTsConfigFile } from "../util/read-json-file.ts";
import { existsSync, statSync } from "node:fs";
import { debugConfig } from "../util/config-debug.ts";

interface InferNodeConfigOptions {
  projectRoot: string;
}

export function inferNodeConfig(options: InferNodeConfigOptions) {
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
    const tsConfigBuild = readTsConfigFile(join(projectRoot, tsConfigBuildFileName));

    if (isTsNodeProject(tsConfigBuild.options)) {
      debugConfig(`Inferred 'nodeConfig' due to module setting in ${tsConfigBuildFileName}`);

      return nodeConfig();
    }
  } else if (isTsConfigProjectRootPresent) {
    const tsConfigProjectRoot = readTsConfigFile(join(projectRoot, tsConfigProjectRootFileName));

    if (isTsNodeProject(tsConfigProjectRoot.options)) {
      debugConfig(
        `Inferred 'nodeConfig' due to module setting in ${tsConfigProjectRootFileName} and no ${tsConfigBuildFileName} present`,
      );

      return nodeConfig();
    }
  }

  return;
}

function isTsNodeProject(options: ts.CompilerOptions) {
  return (
    options.module &&
    [
      ts.ModuleKind.Node16,
      ts.ModuleKind.Node18,
      ts.ModuleKind.Node20,
      ts.ModuleKind.NodeNext,
    ].includes(options.module)
  );
}
