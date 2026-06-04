import createDebug from "debug";
import packageJson from "../../../package.json" with { type: "json" };

export const debugConfig = createDebug(`${packageJson.name}:config`);
