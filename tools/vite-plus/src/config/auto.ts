import { jsBaseConfig } from "./js-base.ts";
import { debugConfig } from "./util/config-debug.ts";
import { mergeAllConfigs } from "./util/merge-all-configs.ts";
import { inferNodeConfig } from "./inferred/node.ts";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { inferJsConfig } from "./inferred/js.ts";

export function autoConfig(metaUrl: string) {
  const projectRoot = dirname(fileURLToPath(metaUrl));

  debugConfig(`Inferring tasks for project: ${projectRoot}`);

  return mergeAllConfigs(
    jsBaseConfig(),
    ...[inferJsConfig({ projectRoot }), inferNodeConfig({ projectRoot })].filter((x) => x != null),
  );
}
