import { statSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

export function readJsonFile<T>(path: string) {
  const fileContent = readFileSync(path, "utf-8");
  return JSON.parse(fileContent) as T;
}

export function readAllTsConfigFilesFromDirectory(directory: string) {
  const tsConfigFiles = new Map<string, ts.ParsedCommandLine>();

  for (const fileName of readdirSync(directory)) {
    const filePath = join(directory, fileName);

    if (!statSync(filePath).isFile()) {
      continue;
    }

    if (fileName.startsWith("tsconfig") && fileName.endsWith(".json")) {
      tsConfigFiles.set(fileName, readTsConfigFile(join(directory, fileName)));
    }
  }

  return tsConfigFiles;
}

export function readTsConfigFile(path: string) {
  const tsConfigFile = ts.readJsonConfigFile(path, (x) => ts.sys.readFile(x));

  return ts.parseJsonSourceFileConfigFileContent(
    tsConfigFile,
    ts.sys,
    join(path, ".."),
    undefined,
    path,
  );
}
