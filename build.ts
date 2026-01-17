import { build } from "tsdown";

export const startBuild = () => {
  build({
    entry: "./src/index.ts",
  });
};
startBuild();
