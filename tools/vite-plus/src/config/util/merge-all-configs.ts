import { type UserConfig, mergeConfig } from "vite-plus";

export function mergeAllConfigs(defaults: UserConfig, ...overrides: UserConfig[]) {
  if (overrides.length === 0) {
    return defaults;
  }

  return overrides.reduce((acc, config) => mergeConfig(acc, config), defaults);
}
